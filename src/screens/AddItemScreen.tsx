import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Button } from '../components/Button';
import { currentUser } from '../data/mockData';
import { wardrobeStore } from '../data/wardrobeStore';
import { mockProductImportProvider } from '../services/productImportProvider';
import { categoryLabels } from '../services/wardrobeLogic';
import { colors, spacing } from '../styles/theme';
import type { Platform, WardrobeCategory } from '../types';

const fallbackImage = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900';

export function AddItemScreen() {
  const [link, setLink] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<WardrobeCategory>('tops');
  const [color, setColor] = useState('米白');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [tags, setTags] = useState('通勤,百搭');
  const [imageUrl, setImageUrl] = useState(fallbackImage);
  const [platform, setPlatform] = useState<Platform>('manual');
  const [shopName, setShopName] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  async function importFromLink() {
    if (!link.trim()) {
      Alert.alert('需要商品链接', '请粘贴淘宝、京东或抖音商品链接。');
      return;
    }
    setIsImporting(true);
    const result = await mockProductImportProvider.parseProductUrl(link.trim());
    wardrobeStore.setLastImport(result);
    setIsImporting(false);
    setPlatform(result.platform);

    if (result.title) setName(result.title);
    if (result.imageUrl) setImageUrl(result.imageUrl);
    if (result.price) setPrice(String(result.price));
    if (result.shopName) setShopName(result.shopName);

    if (result.status !== 'succeeded') {
      Alert.alert('需要手动补全', result.reason ?? '平台暂时无法自动解析，已保留原链接。');
    }
  }

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.85
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setImageUrl(result.assets[0].uri);
    }
  }

  function saveItem() {
    if (!name.trim()) {
      Alert.alert('缺少名称', '请填写衣物名称。');
      return;
    }

    const itemTags = tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    const duplicates = wardrobeStore.findDuplicates({
      name,
      category,
      color,
      brand,
      tags: itemTags
    });

    wardrobeStore.addItem({
      ownerId: currentUser.id,
      name: name.trim(),
      category,
      seasons: ['spring', 'autumn'],
      color: color.trim(),
      brand: brand.trim() || undefined,
      platform,
      price: price ? Number(price) : undefined,
      imageUrl,
      productUrl: link.trim() || undefined,
      shopName: shopName.trim() || undefined,
      tags: itemTags
    });

    Alert.alert(
      '已加入衣橱',
      duplicates.length ? `发现 ${duplicates.length} 件疑似重复衣物，建议稍后检查。` : '这件衣服已经保存。'
    );
    setName('');
    setLink('');
    setBrand('');
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>添加衣物</Text>
      <Text style={styles.subtitle}>支持拍照/相册录入，也可以粘贴淘宝、京东、抖音链接自动预填。</Text>

      <View style={styles.panel}>
        <Text style={styles.label}>商品链接</Text>
        <TextInput
          autoCapitalize="none"
          placeholder="粘贴商品分享链接"
          placeholderTextColor={colors.muted}
          style={styles.input}
          value={link}
          onChangeText={setLink}
        />
        <Button disabled={isImporting} onPress={importFromLink}>
          {isImporting ? '解析中...' : '从链接导入'}
        </Button>
      </View>

      <View style={styles.panel}>
        <Image source={{ uri: imageUrl }} style={styles.preview} />
        <Button variant="secondary" onPress={pickImage}>从相册选择图片</Button>
      </View>

      <View style={styles.panel}>
        <Text style={styles.label}>衣物名称</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="例如：米白色针织开衫" />

        <Text style={styles.label}>品类</Text>
        <View style={styles.categoryGrid}>
          {(Object.keys(categoryLabels) as WardrobeCategory[]).map((key) => (
            <Button key={key} variant={category === key ? 'primary' : 'secondary'} onPress={() => setCategory(key)}>
              {categoryLabels[key]}
            </Button>
          ))}
        </View>

        <Text style={styles.label}>颜色</Text>
        <TextInput style={styles.input} value={color} onChangeText={setColor} />

        <Text style={styles.label}>品牌</Text>
        <TextInput style={styles.input} value={brand} onChangeText={setBrand} placeholder="可选" />

        <Text style={styles.label}>价格</Text>
        <TextInput keyboardType="numeric" style={styles.input} value={price} onChangeText={setPrice} placeholder="可选" />

        <Text style={styles.label}>标签</Text>
        <TextInput style={styles.input} value={tags} onChangeText={setTags} placeholder="用英文逗号分隔" />

        <Button onPress={saveItem}>保存到衣橱</Button>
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
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800'
  },
  input: {
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    minHeight: 46,
    paddingHorizontal: spacing.md
  },
  preview: {
    alignSelf: 'center',
    backgroundColor: colors.surfaceMuted,
    borderRadius: 8,
    height: 260,
    width: '100%'
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm
  }
});
