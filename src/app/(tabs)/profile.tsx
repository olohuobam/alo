import { useFocusEffect } from 'expo-router';
import { router } from 'expo-router';
import { useCallback } from 'react';
import { View } from 'react-native';

import { StoryCard } from '@/components/story-card';
import { Button, Card, Loading, Row, Screen, T } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useAsync } from '@/hooks/use-async';
import { useTheme } from '@/hooks/use-theme';
import { getProfileBundle } from '@/lib/api';
import { useAuth } from '@/lib/auth';

export default function Profile() {
  const c = useTheme();
  const { userId, signOut } = useAuth();
  const bundle = useAsync(() => (userId ? getProfileBundle(userId) : Promise.resolve(null)), [userId]);

  useFocusEffect(
    useCallback(() => {
      bundle.reload();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userId]),
  );

  if (!userId) {
    return (
      <Screen>
        <T variant="title">Your fireside</T>
        <T muted>Create an account to share stories, write blog posts, earn badges and get paid for reads.</T>
        <Button title="Sign in / Sign up" onPress={() => router.push('/auth')} />
      </Screen>
    );
  }

  if (bundle.loading && !bundle.data) return <Loading />;
  const b = bundle.data;
  if (!b) return <Screen><T>Profile not found.</T></Screen>;
  const { profile } = b;
  const initial = (profile.display_name ?? profile.username)[0]?.toUpperCase();

  return (
    <Screen>
      <Row style={{ gap: Spacing.md }}>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' }}>
          <T variant="title" style={{ color: '#fff' }}>{initial}</T>
        </View>
        <View style={{ flex: 1 }}>
          <T variant="heading">{profile.display_name ?? profile.username}</T>
          <T variant="small" muted>@{profile.username}{profile.country ? ` · ${profile.country}` : ''}</T>
        </View>
      </Row>
      {profile.bio ? <T>{profile.bio}</T> : null}

      <Row style={{ gap: Spacing.sm }}>
        <Stat label="Points" value={profile.points.toLocaleString()} />
        <Stat label="Stories" value={String(b.stories.length)} />
        <Stat label="Earned" value={`₦${b.earningsAvailable.toLocaleString()}`} />
      </Row>

      <T variant="heading">Badges</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
        {b.badges.map((badge) => (
          <View
            key={badge.slug}
            style={{ width: '31%', flexGrow: 1, alignItems: 'center', padding: Spacing.sm, borderRadius: Radius.md, backgroundColor: c.muted, opacity: badge.earned ? 1 : 0.35 }}>
            <T style={{ fontSize: 28, lineHeight: 34 }}>{badge.icon}</T>
            <T variant="small" style={{ fontWeight: '700', textAlign: 'center' }}>{badge.name}</T>
          </View>
        ))}
      </View>

      <T variant="heading">Blog</T>
      {b.posts.length === 0 ? <T muted>No posts yet.</T> : null}
      {b.posts.map((p) => (
        <Card key={p.id}>
          <T variant="heading">{p.title}</T>
          <T variant="small" muted>{new Date(p.created_at).toDateString()}</T>
          <T numberOfLines={4}>{p.body}</T>
        </Card>
      ))}

      <T variant="heading">My stories</T>
      {b.stories.length === 0 ? <T muted>You haven’t shared a story yet.</T> : null}
      {b.stories.map((s) => <StoryCard key={s.id} story={s} />)}

      {profile.is_admin ? <Button title="🛡️ Review queue (admin)" onPress={() => router.push('/admin')} /> : null}
      <Button title="Sign out" variant="outline" onPress={signOut} />
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
      <T variant="heading">{value}</T>
      <T variant="small" muted>{label}</T>
    </Card>
  );
}
