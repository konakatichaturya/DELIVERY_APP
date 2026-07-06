import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';
import { Text } from './Text';

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export function QuantityStepper({ quantity, onIncrement, onDecrement, min = 0, max = 99, size = 'md' }: QuantityStepperProps) {
  const { colors, radii, spacing } = useTheme();
  const scale = useSharedValue(1);

  const bump = () => {
    scale.value = withSequence(withTiming(1.25, { duration: 90 }), withTiming(1, { duration: 140 }));
  };

  const animatedTextStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const canDecrement = quantity > min;
  const canIncrement = quantity < max;
  const dim = size === 'sm' ? 28 : 34;

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surfaceElevated,
        borderRadius: radii.pill,
        padding: 3,
        gap: spacing.sm,
      }}
    >
      <Pressable
        disabled={!canDecrement}
        onPress={() => {
          if (!canDecrement) return;
          Haptics.selectionAsync().catch(() => {});
          onDecrement();
        }}
        style={{
          width: dim,
          height: dim,
          borderRadius: dim / 2,
          backgroundColor: colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: canDecrement ? 1 : 0.35,
          borderWidth: 1,
          borderColor: colors.border,
        }}
      >
        <Ionicons name="remove" size={16} color={colors.textPrimary} />
      </Pressable>

      <Animated.View style={[animatedTextStyle, { minWidth: 20, alignItems: 'center' }]}>
        <Text variant="bodyMedium">{quantity}</Text>
      </Animated.View>

      <Pressable
        disabled={!canIncrement}
        onPress={() => {
          if (!canIncrement) return;
          Haptics.selectionAsync().catch(() => {});
          bump();
          onIncrement();
        }}
        style={{
          width: dim,
          height: dim,
          borderRadius: dim / 2,
          backgroundColor: colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: canIncrement ? 1 : 0.35,
        }}
      >
        <Ionicons name="add" size={16} color={colors.onPrimary} />
      </Pressable>
    </View>
  );
}
