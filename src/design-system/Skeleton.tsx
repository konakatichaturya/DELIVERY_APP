import React, { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export function Skeleton({ width = '100%', height = 16, borderRadius = 8, style }: SkeletonProps) {
  const { colors } = useTheme();
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withRepeat(withSequence(withTiming(1, { duration: 700 }), withTiming(0.5, { duration: 700 })), -1, true);
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: colors.skeletonBase,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function RestaurantCardSkeleton() {
  const { colors, radii, spacing } = useTheme();
  return (
    <Animated.View
      style={{
        width: '100%',
        borderRadius: radii.lg,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
        flexDirection: 'row',
        gap: spacing.md,
      }}
    >
      <Skeleton width={92} height={92} borderRadius={radii.md} />
      <Animated.View style={{ flex: 1, gap: spacing.sm, paddingTop: 2 }}>
        <Skeleton height={16} width="70%" />
        <Skeleton height={12} width="50%" />
        <Skeleton height={12} width="85%" />
      </Animated.View>
    </Animated.View>
  );
}

export function MenuItemSkeleton() {
  const { colors, radii, spacing } = useTheme();
  return (
    <Animated.View
      style={{
        flexDirection: 'row',
        gap: spacing.md,
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Animated.View style={{ flex: 1, gap: spacing.sm }}>
        <Skeleton height={16} width="60%" />
        <Skeleton height={12} width="90%" />
        <Skeleton height={12} width="30%" />
      </Animated.View>
      <Skeleton width={84} height={84} borderRadius={radii.md} />
    </Animated.View>
  );
}
