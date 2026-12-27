import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, View } from 'react-native';

import { Button, Card, Chip, ErrorText, Loading, Row, Screen, T } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useAsync } from '@/hooks/use-async';
import { useTheme } from '@/hooks/use-theme';
import { getPending, moderate } from '@/lib/api';
import { CATEGORIES } from '@/lib/seed';

export default function Admin() {
  const c = useTheme();
  const [tab, setTab] = useState<'stories' | 'proverbs'>('stories');
  const [busy, setBusy] = useState<string | null>(null);
  const { data, loading, error, reload } = useAsync(getPending);

  async function act(kind: 'story' | 'proverb', id: string, status: 'published' | 'rejected') {
    setBusy(id);
    try {
      await moderate(kind, id, status);
      await reload();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  function confirmReject(kind: 'story' | 'proverb', id: string) {
    Alert.alert('Reject this?', 'The author will see it as rejected.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reject', style: 'destructive', onPress: () => act(kind, id, 'rejected') },
    ]);
  }

  const stories = data?.stories ?? [];
  const proverbs = data?.proverbs ?? [];

  return (
    <Screen>
      <T variant="title">Review queue</T>
      <T muted>Approve or reject what the community shares.</T>
      <Row>
        <Chip label={`📖 Stories (${stories.length})`} active={tab === 'stories'} onPress={() => setTab('stories')} />
        <Chip label={`🗣️ Proverbs (${proverbs.length})`} active={tab === 'proverbs'} onPress={() => setTab('proverbs')} />
      </Row>
      {loading && !data ? <Loading /> : null}
      <ErrorText message={error} />

      {tab === 'stories' && (
        <>
          {data && stories.length === 0 ? <T muted>All caught up 🎉</T> : null}
          {stories.map((s) => {
            const cat = CATEGORIES.find((x) => x.slug === s.category);
            return (
              <Card key={s.id}>
                <T variant="label" style={{ color: c.primary }}>
                  {cat?.emoji} {cat?.name}{s.culture ? ` · ${s.culture}` : ''}{s.country ? ` · ${s.country}` : ''}
                </T>
                <T variant="heading">{s.title}</T>
                {s.author ? <T variant="small" muted>by @{s.author.username}</T> : null}
                {s.summary ? <T variant="small" muted>{s.summary}</T> : null}
                <T numberOfLines={6}>{s.body}</T>
                {s.source ? <T variant="small" muted>Source: {s.source}</T> : null}
                <Row style={{ gap: Spacing.sm, marginTop: 4 }}>
                  <View style={{ flex: 1 }}>
                    <Button title="Read full" variant="outline" onPress={() => router.push(`/story/${s.id}`)} />
                  </View>
                </Row>
                <Row style={{ gap: Spacing.sm }}>
                  <View style={{ flex: 1 }}>
                    <Button title="Reject" variant="outline" disabled={busy === s.id} onPress={() => confirmReject('story', s.id)} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Button title="Approve" loading={busy === s.id} onPress={() => act('story', s.id, 'published')} />
                  </View>
                </Row>
              </Card>
            );
          })}
        </>
      )}

      {tab === 'proverbs' && (
        <>
          {data && proverbs.length === 0 ? <T muted>All caught up 🎉</T> : null}
          {proverbs.map((p) => (
            <Card key={p.id}>
              <T variant="heading">“{p.text}”</T>
              {p.original_text ? <T style={{ fontStyle: 'italic' }} muted>{p.original_text}</T> : null}
              {p.meaning ? <T variant="small" muted>{p.meaning}</T> : null}
              <T variant="label" style={{ color: c.primary }}>{[p.culture, p.language, p.country].filter(Boolean).join(' · ')}</T>
              <Row style={{ gap: Spacing.sm }}>
                <View style={{ flex: 1 }}>
                  <Button title="Reject" variant="outline" disabled={busy === p.id} onPress={() => confirmReject('proverb', p.id)} />
                </View>
                <View style={{ flex: 1 }}>
                  <Button title="Approve" loading={busy === p.id} onPress={() => act('proverb', p.id, 'published')} />
                </View>
              </Row>
            </Card>
          ))}
        </>
      )}
      <Button title="Refresh" variant="outline" onPress={reload} />
    </Screen>
  );
}
