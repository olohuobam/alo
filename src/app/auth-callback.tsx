// Handles links from Supabase emails (confirm signup, magic link, password reset).
// Email link → alo://auth-callback#access_token=...&refresh_token=...
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { Button, Loading, Screen, T } from '@/components/ui';
import { supabase } from '@/lib/supabase';

function parseParams(url: string) {
  const out: Record<string, string> = {};
  const part = url.includes('#') ? url.split('#')[1] : url.split('?')[1] ?? '';
  for (const kv of part.split('&')) {
    const [k, v] = kv.split('=');
    if (k) out[decodeURIComponent(k)] = decodeURIComponent((v ?? '').replace(/\+/g, ' '));
  }
  return out;
}

export default function AuthCallback() {
  const url = Linking.useURL();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!url || !supabase) return;
    const p = parseParams(url);
    if (p.error_description || p.error) {
      setError(p.error_description || p.error);
      return;
    }
    (async () => {
      try {
        if (p.access_token && p.refresh_token) {
          const { error } = await supabase!.auth.setSession({ access_token: p.access_token, refresh_token: p.refresh_token });
          if (error) throw error;
        } else if (p.code) {
          const { error } = await supabase!.auth.exchangeCodeForSession(p.code);
          if (error) throw error;
        }
        router.replace('/profile');
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      }
    })();
  }, [url]);

  if (error) {
    return (
      <Screen>
        <T variant="title">Link didn’t work</T>
        <T muted>{error}</T>
        <T muted>Links expire after a while — try signing in, or sign up again for a fresh email.</T>
        <Button title="Go to sign in" onPress={() => router.replace('/auth')} />
      </Screen>
    );
  }
  return (
    <Screen>
      <T variant="title">Confirming your account…</T>
      <Loading />
    </Screen>
  );
}
