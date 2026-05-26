import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { WardrobeItem } from '../types';
import { colors, radius, spacing } from '../styles/theme';
import { categoryLabels, seasonLabels } from '../services/wardrobeLogic';

interface ItemCardProps {
  item: WardrobeItem;
  onPress?: () => void;
}

export function ItemCard({ item, onPress }: ItemCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
        <Text style={styles.meta}>
          {categoryLabels[item.category]} · {item.color} · {item.seasons.map((season) => seasonLabels[season]).join('/')}
        </Text>
        <Text numberOfLines={1} style={styles.tags}>{item.tags.join(' · ')}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md
  },
  pressed: {
    opacity: 0.85
  },
  image: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    height: 92,
    width: 76
  },
  body: {
    flex: 1,
    justifyContent: 'center'
  },
  name: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700'
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
    marginTop: spacing.xs
  },
  tags: {
    color: colors.primary,
    fontSize: 13,
    marginTop: spacing.sm
  }
});
