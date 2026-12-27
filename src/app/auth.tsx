import { router } from 'expo-router';
import { useState } from 'react';

import { Button, Chip, ErrorText, Input, Row, Screen, T } from '@/components/ui';
import { useAuth } from '@/lib/auth';
import { isDemo } from '@/lib/supabase';

export default function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'in' | 'up'>('up');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setError(null);
    if (!isDemo) {
      if (!email.includes('@') || password.length < 6) return setError('Enter a valid email and a password of 6+ characters.');
      if (mode === 'up' && !/^[a-zA-Z0-9_]{3,20}$/.test(username)) return setError('Username: 3–20 letters, numbers or _.');
    }
    setBusy(true);
    try {
      if (mode === 'up') await signUp(email.trim(), password, username.trim());
      else await signIn(email.trim(), password);
      router.back();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <T variant="title">{mode === 'up' ? 'Join the fireside' : 'Welcome back'}</T>
      {isDemo ? <T muted>Demo mode: any details work.</T> : null}
      <Row>
        <Chip label="Sign up" active={mode === 'up'} onPress={() => setMode('up')} />
        <Chip label="Sign in" active={mode === 'in'} onPress={() => setMode('in')} />
      </Row>
      {mode === 'up' ? <Input label="Username" value={username} onChangeText={setUsername} autoCapitalize="none" /> : null}
      <Input label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Input label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <ErrorText message={error} />
      <Button title={mode === 'up' ? 'Create account' : 'Sign in'} onPress={submit} loading={busy} />
    </Screen>
  );
}
