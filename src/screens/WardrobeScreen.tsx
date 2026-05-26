import { useMemo, useSyncExternalStore, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { FilterChip } from '../components/FilterChip';
import { ItemCard } from '../components/ItemCard';
import { wardrobeStore } from '../data/wardrobeStore';
import { calculateWardrobeStats, categoryLabels, groupItemsByCategory } from '../services/wardrobeLogic';
import { colors, spacing } from '../styles/theme';
import type { WardrobeCategory, WardrobeFilters } from '../types';

const categoryOptions: Array<WardrobeCategory | 'all'> = ['all', 'tops', 'bottoms', 'dresses', 'outerwear', 'shoes', 'bags', 'accessories'];

export function WardrobeScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<WardrobeCategory | 'all'>('all');
  const snapshot = useSyncExternalStore(wardrobeStore.subscribe, wardrobeStore.getState, wardrobeStore.getState);

  const filters: WardrobeFilters = { query, category };
  const items = useMemo(() => wardrobeStore.listItems(filters), [snapshot, query, category]);
  const grouped = useMemo(() => groupItemsByCategory(items), [items]);
  const stats = useMemo(() => calculateWardrobeStats(snapshot.items), [snapshot.items]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>电子衣橱</Text>
        <Text style={styles.title}>已记录 {stats.activeItems} 件衣物</Text>
        <Text style={styles.subtitle}>按品类、季节、颜色和标签管理，减少重复购买。</Text>
      </View>

      <View style={styles.statRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats.categoryBreakdown.tops + stats.categoryBreakdown.outerwear}</Text>
          <Text style={styles.statLabel}>上装/外套</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{stats.seasonalBreakdown.spring + stats.seasonalBreakdown.autumn}</Text>
          <Text style={styles.statLabel}>春秋可穿</Text>
        </View>
      </View>

      <TextInput
        placeholder="搜索名称、品牌、颜色、标签"
        placeholderTextColor={colors.muted}
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
        {categoryOptions.map((option) => (
          <FilterChip
            key={option}
            label={option === 'all' ? '全部' : categoryLabels[option]}
            selected={category === option}
            onPress={() => setCategory(option)}
          />
        ))}
      </ScrollView>

      {categoryOptions
        .filter((option): option is WardrobeCategory => option !== 'all')
        .map((group) => {
          const groupItems = grouped[group];
          if (!groupItems.length) return null;
          return (
            <View key={group} style={styles.section}>
              <Text style={styles.sectionTitle}>{categoryLabels[group]}</Text>
              <View style={styles.list}>
                {groupItems.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </View>
            </View>
          );
        })}

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>没有匹配的衣物</Text>
          <Text style={styles.emptyText}>换一个筛选条件，或去添加页面录入新衣服。</Text>
        </View>
      ) : null}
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
  header: {
    gap: spacing.sm,
    paddingTop: spacing.md
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800'
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22
  },
  statRow: {
    flexDirection: 'row',
    gap: spacing.md
  },
  statBox: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    flex: 1,
    padding: spacing.lg
  },
  statValue: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: '800'
  },
  statLabel: {
    color: colors.muted,
    marginTop: spacing.xs
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    minHeight: 48,
    paddingHorizontal: spacing.md
  },
  filters: {
    gap: spacing.sm
  },
  section: {
    gap: spacing.md
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  list: {
    gap: spacing.md
  },
  empty: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: spacing.xl
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800'
  },
  emptyText: {
    color: colors.muted,
    marginTop: spacing.sm,
    textAlign: 'center'
  }
});
