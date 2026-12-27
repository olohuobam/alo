import { Share } from 'react-native';

import { Card, ErrorText, Loading, Row, Screen, T } from '@/components/ui';
import { useAsync } from '@/hooks/use-async';
import { useTheme } from '@/hooks/use-theme';
import { getProverbs } from '@/lib/api';

export default function Proverbs() {
  const c = useTheme();
  const { data, loading, error } = useAsync(getProverbs);

  return (
    <Screen>
      <T variant="title">Proverbs</T>
      <T muted>Wisdom of the elders. Tap a proverb to share it.</T>
      {loading ? <Loading /> : null}
      <ErrorText message={error} />
      {data?.map((p) => (
        <Card key={p.id} onPress={() => Share.share({ message: `“${p.text}” — ${p.culture ?? 'African'} proverb\n\nvia ALO` })}>
          <T variant="heading" style={{ fontSize: 18, lineHeight: 26 }}>“{p.text}”</T>
          {p.original_text ? <T style={{ fontStyle: 'italic' }} muted>{p.original_text}</T> : null}
          {p.meaning ? <T variant="small" muted>{p.meaning}</T> : null}
          <Row>
            <T variant="label" style={{ color: c.primary }}>{[p.culture, p.country].filter(Boolean).join(' · ')}</T>
          </Row>
        </Card>
      ))}
    </Screen>
  );
}
