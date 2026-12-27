import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView } from 'react-native';

import { Button, Chip, ErrorText, Input, Row, Screen, T } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { createPost, submitProverb, submitStory } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { CATEGORIES } from '@/lib/seed';

type Kind = 'story' | 'proverb' | 'post';

const empty = { title: '', summary: '', body: '', culture: '', country: '', language: 'English', moral: '', source: '', original: '', meaning: '' };

export default function Create() {
  const { userId } = useAuth();
  const [kind, setKind] = useState<Kind>('story');
  const [f, setF] = useState(empty);
  const [category, setCategory] = useState('folktales');
  const [cover, setCover] = useState<string | null>(null);
  const [rights, setRights] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof empty) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  if (!userId) {
    return (
      <Screen>
        <T variant="title">Share your story</T>
        <T muted>Upload folktales, proverbs and blog posts. Earn badges and get paid when people read your stories.</T>
        <Button title="Sign in to share" onPress={() => router.push('/auth')} />
      </Screen>
    );
  }

  async function pickCover() {
    const r = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7, allowsEditing: true, aspect: [16, 9] });
    if (!r.canceled) setCover(r.assets[0].uri);
  }

  async function submit() {
    setError(null);
    try {
      if (kind === 'story') {
        if (!f.title.trim() || f.body.trim().length < 100) throw new Error('Add a title and at least 100 characters of story.');
        if (!rights) throw new Error('Please confirm you have the right to share this story.');
        setBusy(true);
        await submitStory(
          { title: f.title.trim(), summary: f.summary || null, body: f.body.trim(), category, culture: f.culture || null, country: f.country || null, language: f.language || null, moral: f.moral || null, source: f.source || 'Original' },
          userId!,
          cover,
        );
      } else if (kind === 'proverb') {
        if (!f.body.trim()) throw new Error('Write the proverb.');
        setBusy(true);
        await submitProverb({ text: f.body.trim(), original_text: f.original || null, language: f.language || null, culture: f.culture || null, country: f.country || null, meaning: f.meaning || null }, userId!);
      } else {
        if (!f.title.trim() || !f.body.trim()) throw new Error('Add a title and some text.');
        setBusy(true);
        await createPost({ title: f.title.trim(), body: f.body.trim() }, userId!);
      }
      setF(empty);
      setCover(null);
      setRights(false);
      Alert.alert('Sent! 🎉', kind === 'post' ? 'Your post is live on your profile.' : 'Thanks! It will appear once our team reviews it.');
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <T variant="title">Share</T>
      <Row>
        <Chip label="📖 Story" active={kind === 'story'} onPress={() => setKind('story')} />
        <Chip label="🗣️ Proverb" active={kind === 'proverb'} onPress={() => setKind('proverb')} />
        <Chip label="✍️ Blog post" active={kind === 'post'} onPress={() => setKind('post')} />
      </Row>

      {kind === 'story' && (
        <>
          <Input label="Title" value={f.title} onChangeText={set('title')} placeholder="How the Leopard Got Its Spots" />
          <T variant="small" muted style={{ fontWeight: '600' }}>Category</T>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: Spacing.sm }}>
            {CATEGORIES.map((c) => (
              <Chip key={c.slug} label={`${c.emoji} ${c.name}`} active={category === c.slug} onPress={() => setCategory(c.slug)} />
            ))}
          </ScrollView>
          <Input label="Short summary" value={f.summary} onChangeText={set('summary')} />
          <Input label="Story" value={f.body} onChangeText={set('body')} multiline placeholder="Once upon a time…" />
          <Input label="Lesson / moral (optional)" value={f.moral} onChangeText={set('moral')} />
          <Input label="Culture / people" value={f.culture} onChangeText={set('culture')} placeholder="Yoruba" />
          <Input label="Country" value={f.country} onChangeText={set('country')} placeholder="Nigeria" />
          <Input label="Where is it from?" value={f.source} onChangeText={set('source')} placeholder="Told by my grandmother / my own writing" />
          {cover ? <Image source={{ uri: cover }} style={{ height: 160, borderRadius: Radius.md }} /> : null}
          <Button title={cover ? 'Change cover image' : 'Add cover image'} variant="outline" onPress={pickCover} />
          <Chip label={`${rights ? '☑' : '☐'}  This is my own work, oral tradition, or public domain`} active={rights} onPress={() => setRights(!rights)} />
        </>
      )}

      {kind === 'proverb' && (
        <>
          <Input label="Proverb (English)" value={f.body} onChangeText={set('body')} multiline />
          <Input label="In the original language (optional)" value={f.original} onChangeText={set('original')} />
          <Input label="Language" value={f.language} onChangeText={set('language')} />
          <Input label="Culture / people" value={f.culture} onChangeText={set('culture')} />
          <Input label="Country" value={f.country} onChangeText={set('country')} />
          <Input label="What does it mean?" value={f.meaning} onChangeText={set('meaning')} />
        </>
      )}

      {kind === 'post' && (
        <>
          <Input label="Title" value={f.title} onChangeText={set('title')} />
          <Input label="Post" value={f.body} onChangeText={set('body')} multiline />
        </>
      )}

      <ErrorText message={error} />
      <Button title="Submit" onPress={submit} loading={busy} />
    </Screen>
  );
}
