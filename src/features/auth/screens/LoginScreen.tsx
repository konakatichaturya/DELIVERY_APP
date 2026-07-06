import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Button } from '../../../design-system/Button';
import { AuthTextField } from '../components/AuthTextField';
import { useAuthStore } from '../store/useAuthStore';
import { validateEmail, validatePassword } from '../../../utils/validation';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=900&q=80';

const CUTE_THUMBNAILS = [
  'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&q=80',
  'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&q=80',
  'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&q=80',
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80',
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&q=80',
];

export function LoginScreen({ navigation }: any) {
  const { colors, spacing, radii } = useTheme();
  const logIn = useAuthStore((s) => s.logIn);
  const isSubmitting = useAuthStore((s) => s.isSubmitting);
  const errorMessage = useAuthStore((s) => s.errorMessage);
  const clearError = useAuthStore((s) => s.clearError);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleLogin = async () => {
    const emailResult = validateEmail(email);
    const passwordResult = validatePassword(password);
    setEmailError(emailResult.valid ? null : emailResult.error ?? null);
    setPasswordError(passwordResult.valid ? null : passwordResult.error ?? null);
    if (!emailResult.valid || !passwordResult.valid) return;

    clearError();
    await logIn({ email, password });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={{ height: 280 }}>
          <Image source={{ uri: HERO_IMAGE }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(15,15,20,0.32)' }} />
          <LinearGradient
            colors={['transparent', colors.background]}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '65%' }}
          />
          <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', paddingBottom: spacing.lg }}>
            <View
              style={{
                width: 92,
                height: 92,
                borderRadius: 46,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: spacing.md,
                borderWidth: 3,
                borderColor: 'rgba(255,255,255,0.35)',
              }}
            >
              <Ionicons name="fast-food" size={44} color="#fff" />
            </View>
            <Text variant="display" color="inverse">
              FoodTrack
            </Text>
            <Text variant="caption" color="inverse" style={{ opacity: 0.9, marginTop: 2 }}>
              Delicious, delivered fast
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: -30 }}>
          {CUTE_THUMBNAILS.map((uri, i) => (
            <Image
              key={uri}
              source={{ uri }}
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                borderWidth: 3,
                borderColor: colors.background,
                marginLeft: i === 0 ? 0 : -16,
              }}
            />
          ))}
        </View>

        <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xl }}>
          <View style={{ width: '100%', maxWidth: 320, alignSelf: 'center' }}>
            <Text variant="h2" align="center" style={{ marginBottom: 2 }}>
              Welcome back
            </Text>
            <Text variant="caption" color="secondary" align="center" style={{ marginBottom: spacing.lg }}>
              Sign in to pick up where you left off.
            </Text>

            <View style={{ gap: spacing.md }}>
              <AuthTextField
                label="Email"
                value={email}
                onChangeText={(v) => {
                  setEmail(v);
                  if (emailError) setEmailError(null);
                  if (errorMessage) clearError();
                }}
                placeholder="you@example.com"
                icon="mail-outline"
                error={emailError}
                keyboardType="email-address"
                autoComplete="email"
              />
              <AuthTextField
                label="Password"
                value={password}
                onChangeText={(v) => {
                  setPassword(v);
                  if (passwordError) setPasswordError(null);
                  if (errorMessage) clearError();
                }}
                placeholder="Enter your password"
                icon="lock-closed-outline"
                error={passwordError}
                secureTextEntry
                autoComplete="password"
              />

              {errorMessage ? (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    backgroundColor: colors.dangerSoft,
                    borderRadius: radii.md,
                    padding: spacing.sm,
                  }}
                >
                  <Ionicons name="alert-circle" size={16} color={colors.danger} />
                  <Text variant="tiny" color="danger" style={{ flex: 1 }}>
                    {errorMessage}
                  </Text>
                </View>
              ) : null}

              <Button label={isSubmitting ? 'Signing in…' : 'Sign In'} onPress={handleLogin} loading={isSubmitting} disabled={isSubmitting} fullWidth size="sm" />

              <Text variant="tiny" color="tertiary" align="center">
                Demo account: alex.morgan@example.com / password123
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.xl }}>
              <Text variant="caption" color="secondary">
                Don&apos;t have an account?
              </Text>
              <Text variant="caption" weight="semibold" color="brand" onPress={() => navigation.navigate('SignUp')}>
                Sign Up
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
