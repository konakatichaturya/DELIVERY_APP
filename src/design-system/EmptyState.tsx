import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Text } from './Text';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'neutral' | 'danger';
}

export function EmptyState({ icon = 'fast-food-outline', title, message, actionLabel, onAction, tone = 'neutral' }: EmptyStateProps) {
  const { colors, spacing, radii } = useTheme();

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', padding: spacing.xxl, gap: spacing.md }}>
      <View
        style={{
          width: 88,
          height: 88,
          borderRadius: radii.pill,
          backgroundColor: tone === 'danger' ? colors.dangerSoft : colors.primarySoft,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: spacing.sm,
        }}
      >
        <Ionicons name={icon} size={40} color={tone === 'danger' ? colors.danger : colors.primary} />
      </View>
      <Text variant="h3" align="center">
        {title}
      </Text>
      {message ? (
        <Text variant="body" color="secondary" align="center" style={{ maxWidth: 280 }}>
          {message}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} style={{ marginTop: spacing.sm }} />
      ) : null}
    </View>
  );
}
