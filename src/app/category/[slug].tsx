import { Stack, useLocalSearchParams } from 'expo-router';

import { StoryCard } from '@/components/story-card';
import { Loading, Screen, T } from '@/components/ui';
import { useAsync } from '@/hooks/use-async';
import { getStories } from '@/lib/api';
import { CATEGORIES } from '@/lib/seed';

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const cat = CATEGORIES.find((c) => c.slug === slug);
  const { data, loading } = useAsync(() => getStories({ category: slug }), [slug]);

  return (
    <>
      <Stack.Screen options={{ title: cat?.name ?? '' }} />
      <Screen>
        <T style={{ fontSize: 44, lineHeight: 52 }}>{cat?.emoji}</T>
        <T variant="title">{cat?.name}</T>
        <T muted>{cat?.description}</T>
        {loading ? <Loading /> : null}
        {data?.length === 0 ? <T muted>No stories here yet. Share the first one!</T> : null}
        {data?.map((s) => <StoryCard key={s.id} story={s} />)}
      </Screen>
    </>
  );
}
