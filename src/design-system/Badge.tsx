import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Text } from './Text';

type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'brand';

interface BadgeProps {
  label: string;
  tone?: Tone;
  icon?: React.ReactNode;
}

export function Badge({ label, tone = 'neutral', icon }: BadgeProps) {
  const { colors, radii, spacing } = useTheme();

  const toneMap: Record<Tone, { bg: string; fg: 'success' | 'warning' | 'danger' | 'primary' | 'brand' | 'secondary' }> = {
    neutral: { bg: colors.surfaceElevated, fg: 'secondary' },
    success: { bg: colors.successSoft, fg: 'success' },
    warning: { bg: colors.warningSoft, fg: 'warning' },
    danger: { bg: colors.dangerSoft, fg: 'danger' },
    info: { bg: colors.infoSoft, fg: 'primary' },
    brand: { bg: colors.primarySoft, fg: 'brand' },
  };

  const t = toneMap[tone];

  return (
    <View
      style={{
        backgroundColor: t.bg,
        borderRadius: radii.pill,
        paddingVertical: spacing.xs / 1.5,
        paddingHorizontal: spacing.sm + 2,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        alignSelf: 'flex-start',
      }}
    >
      {icon}
      <Text variant="tiny" color={t.fg} weight="semibold">
        {label}
      </Text>
    </View>
  );
}
