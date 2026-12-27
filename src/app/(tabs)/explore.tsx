import { useState } from 'react';
import { ScrollView } from 'react-native';

import { StoryCard } from '@/components/story-card';
import { Chip, ErrorText, Input, Loading, Screen, T } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useAsync } from '@/hooks/use-async';
import { getStories } from '@/lib/api';
import { CATEGORIES } from '@/lib/seed';

export default function Explore() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | undefined>();
  const stories = useAsync(() => getStories({ search: search.trim() || undefined, category }), [search, category]);

  return (
    <Screen>
      <T variant="title">Explore</T>
      <Input label="Search" placeholder="Tortoise, Zulu, Ghana, Amina…" value={search} onChangeText={setSearch} autoCapitalize="none" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Spacing.sm }}>
        <Chip label="All" active={!category} onPress={() => setCategory(undefined)} />
        {CATEGORIES.map((c) => (
          <Chip key={c.slug} label={`${c.emoji} ${c.name}`} active={category === c.slug} onPress={() => setCategory(c.slug)} />
        ))}
      </ScrollView>
      {stories.loading ? <Loading /> : null}
      <ErrorText message={stories.error} />
      {stories.data?.length === 0 ? <T muted>No stories yet. Be the first to share one.</T> : null}
      {stories.data?.map((s) => <StoryCard key={s.id} story={s} />)}
    </Screen>
  );
}
