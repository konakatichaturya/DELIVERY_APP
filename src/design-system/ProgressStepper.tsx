import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { Text } from './Text';

export interface StepperStep {
  key: string;
  label: string;
  description?: string;
  icon: keyof typeof Ionicons.glyphMap;
  timestamp?: string;
}

export type StepState = 'done' | 'active' | 'pending';

interface ProgressStepperProps {
  steps: StepperStep[];
  currentIndex: number;
  isError?: boolean;
}

function stepStateOf(index: number, currentIndex: number, isError?: boolean): StepState {
  if (isError && index === currentIndex) return 'pending';
  if (index < currentIndex) return 'done';
  if (index === currentIndex) return 'active';
  return 'pending';
}

function PulsingRing({ color }: { color: string }) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    scale.value = withRepeat(withSequence(withTiming(1.6, { duration: 900 }), withTiming(1, { duration: 0 })), -1, false);
    opacity.value = withRepeat(withSequence(withTiming(0, { duration: 900 }), withTiming(0.6, { duration: 0 })), -1, false);
  }, [scale, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: color,
        },
        animatedStyle,
      ]}
    />
  );
}

export function ProgressStepper({ steps, currentIndex, isError = false }: ProgressStepperProps) {
  const { colors, spacing } = useTheme();

  return (
    <View>
      {steps.map((step, index) => {
        const state = stepStateOf(index, currentIndex, isError);
        const isLast = index === steps.length - 1;
        const nodeColor = state === 'pending' ? colors.surfaceElevated : isError && state === 'active' ? colors.danger : colors.primary;
        const iconColor = state === 'pending' ? colors.textTertiary : colors.onPrimary;
        const lineColor = state === 'done' ? colors.primary : colors.border;

        return (
          <View key={step.key} style={{ flexDirection: 'row' }}>
            <View style={{ alignItems: 'center', width: 40 }}>
              <View style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
                {state === 'active' && !isError && <PulsingRing color={colors.primary} />}
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    backgroundColor: nodeColor,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: state === 'pending' ? 1 : 0,
                    borderColor: colors.border,
                  }}
                >
                  <Ionicons name={isError && state === 'active' ? 'close' : step.icon} size={18} color={iconColor} />
                </View>
              </View>
              {!isLast && <View style={{ width: 2, flex: 1, minHeight: 36, backgroundColor: lineColor }} />}
            </View>
            <View style={{ flex: 1, paddingBottom: spacing.xl, paddingLeft: spacing.md, paddingTop: spacing.xs }}>
              <Text variant="bodyMedium" color={state === 'pending' ? 'tertiary' : 'primary'}>
                {step.label}
              </Text>
              {step.description ? (
                <Text variant="caption" color="secondary" style={{ marginTop: 2 }}>
                  {step.description}
                </Text>
              ) : null}
              {step.timestamp ? (
                <Text variant="tiny" color="tertiary" style={{ marginTop: 4 }}>
                  {step.timestamp}
                </Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}
