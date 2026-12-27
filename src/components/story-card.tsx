import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Card, Row, T } from '@/components/ui';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { CATEGORIES } from '@/lib/seed';
import type { Story } from '@/lib/types';

export function StoryCard({ story, compact }: { story: Story; compact?: boolean }) {
  const c = useTheme();
  const cat = CATEGORIES.find((x) => x.slug === story.category);
  return (
    <Card onPress={() => router.push(`/story/${story.id}`)} style={compact ? { width: 260 } : undefined}>
      {story.cover_url ? (
        <Image source={{ uri: story.cover_url }} style={{ height: 140, borderRadius: Radius.sm }} contentFit="cover" />
      ) : (
        <View style={{ height: compact ? 90 : 110, borderRadius: Radius.sm, backgroundColor: c.muted, alignItems: 'center', justifyContent: 'center' }}>
          <T style={{ fontSize: 44, lineHeight: 52 }}>{cat?.emoji ?? '📖'}</T>
        </View>
      )}
      <T variant="label" style={{ color: c.primary }}>
        {cat?.name}
        {story.culture ? ` · ${story.culture}` : ''}
      </T>
      <T variant="heading" numberOfLines={2}>
        {story.title}
      </T>
      {story.summary ? (
        <T variant="small" muted numberOfLines={2}>
          {story.summary}
        </T>
      ) : null}
      <Row>
        <Ionicons name="eye-outline" size={14} color={c.textSecondary} />
        <T variant="small" muted>{story.read_count.toLocaleString()}</T>
        <Ionicons name="heart-outline" size={14} color={c.textSecondary} style={{ marginLeft: 8 }} />
        <T variant="small" muted>{story.like_count.toLocaleString()}</T>
        {story.status !== 'published' ? (
          <T variant="small" style={{ marginLeft: 'auto', color: c.accent, fontWeight: '700' }}>
            {story.status === 'pending' ? 'In review' : 'Rejected'}
          </T>
        ) : null}
      </Row>
    </Card>
  );
}
