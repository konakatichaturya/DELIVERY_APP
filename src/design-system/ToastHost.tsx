import React, { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp, FadeOutUp, Layout } from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { useToastStore, ToastTone } from './toastStore';
import { Text } from './Text';

const toneIcon: Record<ToastTone, keyof typeof Ionicons.glyphMap> = {
  success: 'checkmark-circle',
  info: 'information-circle',
  warning: 'warning',
  danger: 'alert-circle',
};

function ToastCard({ id, title, message, tone }: { id: string; title: string; message?: string; tone: ToastTone }) {
  const { colors, radii, spacing, shadow } = useTheme();
  const dismiss = useToastStore((s) => s.dismiss);

  useEffect(() => {
    const timer = setTimeout(() => dismiss(id), 3200);
    return () => clearTimeout(timer);
  }, [id, dismiss]);

  const toneColor: Record<ToastTone, string> = {
    success: colors.success,
    info: colors.info,
    warning: colors.warning,
    danger: colors.danger,
  };

  return (
    <Animated.View
      entering={FadeInUp.springify().damping(16)}
      exiting={FadeOutUp}
      layout={Layout}
      style={[
        {
          backgroundColor: colors.surface,
          borderRadius: radii.md,
          padding: spacing.md,
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: spacing.sm,
          marginBottom: spacing.sm,
          borderLeftWidth: 3,
          borderLeftColor: toneColor[tone],
        },
        shadow.md,
      ]}
    >
      <Ionicons name={toneIcon[tone]} size={20} color={toneColor[tone]} style={{ marginTop: 1 }} />
      <View style={{ flex: 1 }}>
        <Text variant="bodyMedium">{title}</Text>
        {message ? (
          <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
            {message}
          </Text>
        ) : null}
      </View>
      <Pressable onPress={() => dismiss(id)} hitSlop={8}>
        <Ionicons name="close" size={16} color={colors.textTertiary} />
      </Pressable>
    </Animated.View>
  );
}

export function ToastHost() {
  const toasts = useToastStore((s) => s.toasts);
  const insets = useSafeAreaInsets();

  if (toasts.length === 0) return null;

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        top: insets.top + 8,
        left: 0,
        right: 0,
        paddingHorizontal: 16,
        zIndex: 999,
      }}
    >
      {toasts.map((t) => (
        <ToastCard key={t.id} {...t} />
      ))}
    </View>
  );
}
