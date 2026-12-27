import { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextProps,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'small' | 'label';

export function T({ variant = 'body', muted, style, ...rest }: TextProps & { variant?: Variant; muted?: boolean }) {
  const c = useTheme();
  return <Text style={[{ color: muted ? c.textSecondary : c.text }, text[variant], style]} {...rest} />;
}

const text = StyleSheet.create({
  display: { fontFamily: Fonts.serif, fontSize: 34, lineHeight: 40, fontWeight: '700' },
  title: { fontFamily: Fonts.serif, fontSize: 26, lineHeight: 32, fontWeight: '700' },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 24 },
  small: { fontSize: 13, lineHeight: 18 },
  label: { fontSize: 12, lineHeight: 16, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
});

export function Screen({ children, scroll = true, padded = true }: { children: ReactNode; scroll?: boolean; padded?: boolean }) {
  const c = useTheme();
  const inner = <View style={[padded && { padding: Spacing.md }, { gap: Spacing.md }]}>{children}</View>;
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: c.background }}>
      {scroll ? (
        <ScrollView contentContainerStyle={{ paddingBottom: 120 }} keyboardShouldPersistTaps="handled">
          {inner}
        </ScrollView>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}

export function Card({ children, style, onPress }: { children: ReactNode; style?: ViewStyle; onPress?: () => void }) {
  const c = useTheme();
  const s = [{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: Radius.md, padding: Spacing.md, gap: Spacing.sm }, style];
  if (!onPress) return <View style={s}>{children}</View>;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [...s, pressed && { opacity: 0.8 }]}>
      {children}
    </Pressable>
  );
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading,
  disabled,
}: {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
}) {
  const c = useTheme();
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => ({
        backgroundColor: primary ? c.primary : 'transparent',
        borderColor: c.primary,
        borderWidth: 1.5,
        borderRadius: Radius.pill,
        paddingVertical: 14,
        paddingHorizontal: Spacing.lg,
        alignItems: 'center',
        opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
      })}>
      {loading ? (
        <ActivityIndicator color={primary ? c.primaryText : c.primary} />
      ) : (
        <Text style={{ color: primary ? c.primaryText : c.primary, fontWeight: '700', fontSize: 16 }}>{title}</Text>
      )}
    </Pressable>
  );
}

export function Input({ label, ...props }: TextInputProps & { label: string }) {
  const c = useTheme();
  return (
    <View style={{ gap: 6 }}>
      <T variant="small" muted style={{ fontWeight: '600' }}>
        {label}
      </T>
      <TextInput
        placeholderTextColor={c.textSecondary}
        {...props}
        style={[
          {
            backgroundColor: c.card,
            borderColor: c.border,
            borderWidth: 1,
            borderRadius: Radius.sm,
            padding: 12,
            fontSize: 16,
            color: c.text,
          },
          props.multiline && { minHeight: 140, textAlignVertical: 'top' },
        ]}
      />
    </View>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  const c = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: Radius.pill,
        backgroundColor: active ? c.primary : c.muted,
      }}>
      <Text style={{ color: active ? c.primaryText : c.text, fontWeight: '600', fontSize: 14 }}>{label}</Text>
    </Pressable>
  );
}

export function Loading() {
  const c = useTheme();
  return <ActivityIndicator color={c.primary} style={{ marginTop: Spacing.xl }} />;
}

export function ErrorText({ message }: { message: string | null }) {
  if (!message) return null;
  return <T style={{ color: '#C62828' }}>{message}</T>;
}

export function Row({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }, style]}>{children}</View>;
}
