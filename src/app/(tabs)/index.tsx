import { router } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';

import { StoryCard } from '@/components/story-card';
import { Card, ErrorText, Loading, Row, Screen, T } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useAsync } from '@/hooks/use-async';
import { useTheme } from '@/hooks/use-theme';
import { getCategories, getProverbs, getStories, proverbOfTheDay } from '@/lib/api';
import { isDemo } from '@/lib/supabase';

export default function Home() {
  const c = useTheme();
  const cats = useAsync(getCategories);
  const popular = useAsync(() => getStories({ sort: 'popular', limit: 8 }));
  const latest = useAsync(() => getStories({ sort: 'new', limit: 10 }));
  const proverbs = useAsync(getProverbs);
  const pod = proverbOfTheDay(proverbs.data ?? []);

  return (
    <Screen>
      <View style={{ gap: 4 }}>
        <T variant="label" style={{ color: c.primary }}>Àlọ́ · Stories of Africa</T>
        <T variant="display">Gather round the fire.</T>
        {isDemo ? <T variant="small" muted>Demo mode — connect Supabase to go live.</T> : null}
      </View>

      {pod ? (
        <Card style={{ backgroundColor: c.primary, borderColor: c.primary }} onPress={() => router.push('/proverbs')}>
          <T variant="label" style={{ color: '#FFE9C7' }}>Proverb of the day · {pod.culture}</T>
          <T variant="title" style={{ color: '#fff', fontSize: 22, lineHeight: 30 }}>“{pod.text}”</T>
          {pod.meaning ? <T variant="small" style={{ color: '#FFE9C7' }}>{pod.meaning}</T> : null}
        </Card>
      ) : null}

      <T variant="heading">Browse</T>
      {cats.loading ? <Loading /> : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
        {cats.data?.map((cat) => (
          <Pressable
            key={cat.slug}
            onPress={() => router.push(`/category/${cat.slug}`)}
            style={({ pressed }) => ({
              width: '48%',
              flexGrow: 1,
              backgroundColor: c.muted,
              borderRadius: Radius.md,
              padding: Spacing.md,
              opacity: pressed ? 0.8 : 1,
            })}>
            <T style={{ fontSize: 26, lineHeight: 32 }}>{cat.emoji}</T>
            <T variant="heading" style={{ fontSize: 16 }}>{cat.name}</T>
          </Pressable>
        ))}
      </View>

      <Row style={{ justifyContent: 'space-between' }}>
        <T variant="heading">Most loved</T>
      </Row>
      <ErrorText message={popular.error} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Spacing.md }}>
        {popular.data?.map((s) => <StoryCard key={s.id} story={s} compact />)}
      </ScrollView>

      <T variant="heading">Fresh from the village</T>
      {latest.loading ? <Loading /> : null}
      {latest.data?.map((s) => <StoryCard key={s.id} story={s} />)}
    </Screen>
  );
}
