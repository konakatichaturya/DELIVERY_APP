import React from 'react';
import { Pressable, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';
import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  style,
}: ButtonProps) {
  const { colors, radii, spacing } = useTheme();
  const scale = useSharedValue(1);
  const isInactive = disabled || loading;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const sizeStyles: Record<Size, { paddingVertical: number; paddingHorizontal: number; fontVariant: 'body' | 'bodyLarge' }> = {
    sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, fontVariant: 'body' },
    md: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl, fontVariant: 'bodyLarge' },
    lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xxl, fontVariant: 'bodyLarge' },
  };

  const variantBg: Record<Variant, string> = {
    primary: colors.primary,
    secondary: colors.surfaceElevated,
    outline: 'transparent',
    ghost: 'transparent',
    danger: colors.danger,
  };

  const variantTextColor: Record<Variant, 'inverse' | 'primary' | 'brand' | 'danger'> = {
    primary: 'inverse',
    secondary: 'primary',
    outline: 'brand',
    ghost: 'brand',
    danger: 'inverse',
  };

  const s = sizeStyles[size];

  return (
    <AnimatedPressable
      disabled={isInactive}
      onPressIn={() => {
        if (isInactive) return;
        scale.value = withTiming(0.96, { duration: 90 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 120 });
      }}
      onPress={() => {
        if (isInactive) return;
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={[
        animatedStyle,
        {
          backgroundColor: variantBg[variant],
          paddingVertical: s.paddingVertical,
          paddingHorizontal: s.paddingHorizontal,
          borderRadius: radii.md,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: spacing.sm,
          opacity: isInactive ? 0.5 : 1,
          width: fullWidth ? '100%' : undefined,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderColor: colors.primary,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' || variant === 'danger' ? colors.onPrimary : colors.primary} />
      ) : (
        <>
          {icon}
          <Text variant={s.fontVariant === 'bodyLarge' ? 'bodyMedium' : 'bodyMedium'} color={variantTextColor[variant]}>
            {label}
          </Text>
        </>
      )}
    </AnimatedPressable>
  );
}
