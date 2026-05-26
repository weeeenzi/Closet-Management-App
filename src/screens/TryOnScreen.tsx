import { useMemo, useState, useSyncExternalStore } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Button } from '../components/Button';
import { ItemCard } from '../components/ItemCard';
import { currentUser } from '../data/mockData';
import { wardrobeStore } from '../data/wardrobeStore';
import { mockTryOnProvider } from '../services/tryOnProvider';
import { colors, spacing } from '../styles/theme';

const defaultPersonImage = 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900';

export function TryOnScreen() {
  const snapshot = useSyncExternalStore(wardrobeStore.subscribe, wardrobeStore.getState, wardrobeStore.getState);
  const items = useMemo(() => snapshot.items.filter((item) => item.status === 'active'), [snapshot.items]);
  const [personImageUrl, setPersonImageUrl] = useState(defaultPersonImage);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>(items.slice(0, 2).map((item) => item.id));
  const [isCreating, setIsCreating] = useState(false);

  async function pickPersonImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.85
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setPersonImageUrl(result.assets[0].uri);
    }
  }

  function toggleItem(id: string) {
    setSelectedItemIds((current) => {
      if (current.includes(id)) return current.filter((itemId) => itemId !== id);
      return [...current, id];
    });
  }

  async function createTryOn() {
    if (!personImageUrl || selectedItemIds.length === 0) {
      Alert.alert('无法生成', '请上传真人全身照并至少选择一件衣物。');
      return;
    }

    setIsCreating(true);
    const queued = await mockTryOnProvider.createTryOnJob({
      ownerId: currentUser.id,
      personImageUrl,
      itemIds: selectedItemIds
    });
    wardrobeStore.addTryOnJob(queued);
    wardrobeStore.updateTryOnJob(queued.id, { status: 'processing' });
    const completed = await mockTryOnProvider.completeTryOnJob({ ...queued, status: 'processing' });
    wardrobeStore.updateTryOnJob(queued.id, completed);
    setIsCreating(false);

    Alert.alert(completed.status === 'succeeded' ? '试穿完成' : '试穿失败', completed.failureReason ?? '已保存到试穿历史。');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>真人试穿预览</Text>
      <Text style={styles.subtitle}>上传一张全身照，选择衣橱里的衣物，生成轻量搭配预览。</Text>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>你的全身照</Text>
        <Image source={{ uri: personImageUrl }} style={styles.personImage} />
        <Text style={styles.privacy}>照片仅用于本次试穿任务；你可以在历史记录中删除原图和结果图。</Text>
        <Button variant="secondary" onPress={pickPersonImage}>更换照片</Button>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>选择衣物</Text>
        <View style={styles.list}>
          {items.map((item) => (
            <View key={item.id} style={selectedItemIds.includes(item.id) ? styles.selectedItem : undefined}>
              <ItemCard item={item} onPress={() => toggleItem(item.id)} />
            </View>
          ))}
        </View>
        <Button disabled={isCreating} onPress={createTryOn}>
          {isCreating ? '生成中...' : `生成试穿预览（${selectedItemIds.length} 件）`}
        </Button>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>试穿历史</Text>
        {snapshot.tryOnJobs.map((job) => (
          <View key={job.id} style={styles.job}>
            <View style={styles.jobHeader}>
              <Text style={styles.jobStatus}>{statusText(job.status)}</Text>
              <Text style={styles.jobMeta}>{job.itemIds.length} 件衣物</Text>
            </View>
            {job.resultImageUrl ? <Image source={{ uri: job.resultImageUrl }} style={styles.resultImage} /> : null}
            {job.failureReason ? <Text style={styles.error}>{job.failureReason}</Text> : null}
            <Button variant="danger" onPress={() => wardrobeStore.deleteTryOnAsset(job.id)}>删除照片和结果</Button>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function statusText(status: string): string {
  if (status === 'queued') return '排队中';
  if (status === 'processing') return '生成中';
  if (status === 'succeeded') return '已完成';
  return '失败';
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    gap: spacing.lg,
    padding: spacing.lg,
    paddingBottom: 120
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    paddingTop: spacing.md
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22
  },
  panel: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    gap: spacing.md,
    padding: spacing.lg
  },
  panelTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  personImage: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 8,
    height: 340,
    width: '100%'
  },
  privacy: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19
  },
  list: {
    gap: spacing.md
  },
  selectedItem: {
    borderColor: colors.primary,
    borderRadius: 8,
    borderWidth: 2
  },
  job: {
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  jobStatus: {
    color: colors.primary,
    fontWeight: '800'
  },
  jobMeta: {
    color: colors.muted
  },
  resultImage: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 8,
    height: 260,
    width: '100%'
  },
  error: {
    color: colors.danger
  }
});
