import { useSyncExternalStore } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { currentUser } from '../data/mockData';
import { wardrobeStore } from '../data/wardrobeStore';
import { calculateWardrobeStats } from '../services/wardrobeLogic';
import { colors, spacing } from '../styles/theme';

export function ProfileScreen() {
  const snapshot = useSyncExternalStore(wardrobeStore.subscribe, wardrobeStore.getState, wardrobeStore.getState);
  const stats = calculateWardrobeStats(snapshot.items);
  const successfulTryOns = snapshot.tryOnJobs.filter((job) => job.status === 'succeeded').length;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>我的</Text>
      <View style={styles.panel}>
        <Text style={styles.name}>{currentUser.name}</Text>
        <Text style={styles.meta}>云同步账号 · 本地演示环境</Text>
      </View>

      <View style={styles.grid}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{stats.activeItems}</Text>
          <Text style={styles.metricLabel}>衣物</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{successfulTryOns}</Text>
          <Text style={styles.metricLabel}>试穿结果</Text>
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>隐私和数据</Text>
        <Text style={styles.copy}>用户照片、衣物图和试穿结果默认私有。删除试穿资产后，原图和结果图不再展示。</Text>
        <Button
          variant="secondary"
          onPress={() => {
            snapshot.tryOnJobs.forEach((job) => wardrobeStore.deleteTryOnAsset(job.id));
          }}
        >
          删除全部试穿照片
        </Button>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>后端接口占位</Text>
        <Text style={styles.copy}>当前使用 mock provider。替换真实服务时接入登录、对象存储、商品解析、AI 试穿任务队列即可。</Text>
      </View>
    </ScrollView>
  );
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
  panel: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    gap: spacing.md,
    padding: spacing.lg
  },
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800'
  },
  meta: {
    color: colors.muted
  },
  grid: {
    flexDirection: 'row',
    gap: spacing.md
  },
  metric: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    flex: 1,
    padding: spacing.lg
  },
  metricValue: {
    color: colors.primary,
    fontSize: 26,
    fontWeight: '800'
  },
  metricLabel: {
    color: colors.muted,
    marginTop: spacing.xs
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  copy: {
    color: colors.muted,
    lineHeight: 21
  }
});
