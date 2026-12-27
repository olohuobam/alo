import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Share, View } from 'react-native';

import { Card, Loading, Row, Screen, T } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useAsync } from '@/hooks/use-async';
import { useTheme } from '@/hooks/use-theme';
import { getStory, isLiked, recordRead, toggleLike } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { CATEGORIES } from '@/lib/seed';

export default function StoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = useTheme();
  const { userId } = useAuth();
  const { data: story, loading } = useAsync(() => getStory(id), [id]);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    if (!story) return;
    setLikes(story.like_count);
    if (userId) {
      recordRead(story.id).catch(() => {});
      isLiked(story.id).then(setLiked).catch(() => {});
    }
  }, [story, userId]);

  if (loading) return <Loading />;
  if (!story) return <T style={{ padding: 16 }}>Story not found.</T>;

  const cat = CATEGORIES.find((x) => x.slug === story.category);

  async function onLike() {
    if (!userId) return router.push('/auth');
    const now = await toggleLike(story!.id);
    setLiked(now);
    setLikes((n) => n + (now ? 1 : -1));
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={() => Share.share({ message: `${story.title} — read it on ALO` })} hitSlop={10}>
              <Ionicons name="share-outline" size={22} color={c.primary} />
            </Pressable>
          ),
        }}
      />
      <Screen>
        {story.cover_url ? <Image source={{ uri: story.cover_url }} style={{ height: 220, borderRadius: Radius.md }} contentFit="cover" /> : null}
        <T variant="label" style={{ color: c.primary }}>
          {cat?.emoji} {cat?.name}
          {story.culture ? ` · ${story.culture}` : ''}
          {story.country ? ` · ${story.country}` : ''}
        </T>
        <T variant="display" style={{ fontSize: 30, lineHeight: 36 }}>{story.title}</T>
        {story.author ? <T variant="small" muted>Shared by @{story.author.username}</T> : null}

        <View style={{ gap: Spacing.md }}>
          {story.body.split(/\n\s*\n/).map((para, i) => (
            <T key={i} style={{ fontSize: 18, lineHeight: 30 }}>{para.trim()}</T>
          ))}
        </View>

        {story.moral ? (
          <Card style={{ backgroundColor: c.muted, borderColor: c.muted }}>
            <T variant="label" style={{ color: c.primary }}>The lesson</T>
            <T style={{ fontStyle: 'italic' }}>{story.moral}</T>
          </Card>
        ) : null}

        <Row>
          <Pressable onPress={onLike} hitSlop={10} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name={liked ? 'heart' : 'heart-outline'} size={26} color={c.primary} />
            <T>{likes}</T>
          </Pressable>
          <T variant="small" muted style={{ marginLeft: 'auto' }}>{story.read_count.toLocaleString()} reads</T>
        </Row>
        {story.source ? <T variant="small" muted>Source: {story.source}</T> : null}
      </Screen>
    </>
  );
}
