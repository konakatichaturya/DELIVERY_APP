import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Button } from '../../../design-system/Button';
import { AuthTextField } from '../components/AuthTextField';
import { useAuthStore } from '../store/useAuthStore';
import { validateEmail, validateName, validatePassword } from '../../../utils/validation';

export function SignUpScreen({ navigation }: any) {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const signUp = useAuthStore((s) => s.signUp);
  const isSubmitting = useAuthStore((s) => s.isSubmitting);
  const errorMessage = useAuthStore((s) => s.errorMessage);
  const clearError = useAuthStore((s) => s.clearError);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);

  const handleSignUp = async () => {
    const nameResult = validateName(name);
    const emailResult = validateEmail(email);
    const passwordResult = validatePassword(password);
    const confirmResult =
      password === confirmPassword ? { valid: true } : { valid: false, error: 'Passwords do not match.' };

    setNameError(nameResult.valid ? null : nameResult.error ?? null);
    setEmailError(emailResult.valid ? null : emailResult.error ?? null);
    setPasswordError(passwordResult.valid ? null : passwordResult.error ?? null);
    setConfirmError(confirmResult.valid ? null : confirmResult.error ?? null);

    if (!nameResult.valid || !emailResult.valid || !passwordResult.valid || !confirmResult.valid) return;

    clearError();
    await signUp({ name, email, password });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: spacing.lg, paddingBottom: spacing.xl }}>
        <Ionicons
          name="arrow-back"
          size={22}
          color={colors.textPrimary}
          onPress={() => navigation.goBack()}
          style={{ marginTop: insets.top + spacing.sm, marginBottom: spacing.lg }}
        />

        <View style={{ flex: 1, justifyContent: 'center' }}>
          <View style={{ width: '100%', maxWidth: 320, alignSelf: 'center' }}>
            <Text variant="h2" align="center">
              Create account
            </Text>
            <Text variant="caption" color="secondary" align="center" style={{ marginTop: 2, marginBottom: spacing.lg }}>
              Sign up to start ordering with FoodTrack.
            </Text>

            <View style={{ gap: spacing.md }}>
              <AuthTextField
                label="Full name"
                value={name}
                onChangeText={(v) => {
                  setName(v);
                  if (nameError) setNameError(null);
                }}
                placeholder="Alex Morgan"
                icon="person-outline"
                error={nameError}
                autoCapitalize="words"
                autoComplete="name"
              />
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
                }}
                placeholder="At least 6 characters"
                icon="lock-closed-outline"
                error={passwordError}
                secureTextEntry
              />
              <AuthTextField
                label="Confirm password"
                value={confirmPassword}
                onChangeText={(v) => {
                  setConfirmPassword(v);
                  if (confirmError) setConfirmError(null);
                }}
                placeholder="Re-enter your password"
                icon="lock-closed-outline"
                error={confirmError}
                secureTextEntry
              />

              {errorMessage ? (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.sm,
                    backgroundColor: colors.dangerSoft,
                    borderRadius: 12,
                    padding: spacing.sm,
                  }}
                >
                  <Ionicons name="alert-circle" size={16} color={colors.danger} />
                  <Text variant="tiny" color="danger" style={{ flex: 1 }}>
                    {errorMessage}
                  </Text>
                </View>
              ) : null}

              <Button
                label={isSubmitting ? 'Creating account…' : 'Create Account'}
                onPress={handleSignUp}
                loading={isSubmitting}
                disabled={isSubmitting}
                fullWidth
                size="sm"
              />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.xl }}>
              <Text variant="caption" color="secondary">
                Already have an account?
              </Text>
              <Text variant="caption" weight="semibold" color="brand" onPress={() => navigation.navigate('Login')}>
                Sign In
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
