import React from 'react';
import { TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';

interface AddressFormProps {
  address: string;
  onChangeAddress: (value: string) => void;
  notes: string;
  onChangeNotes: (value: string) => void;
  error?: string | null;
}

export function AddressForm({ address, onChangeAddress, notes, onChangeNotes, error }: AddressFormProps) {
  const { colors, radii, spacing } = useTheme();

  return (
    <View style={{ gap: spacing.sm }}>
      <Text variant="bodyMedium">Delivery address</Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          backgroundColor: colors.surfaceElevated,
          borderRadius: radii.md,
          borderWidth: 1.5,
          borderColor: error ? colors.danger : 'transparent',
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
          gap: spacing.sm,
        }}
      >
        <Ionicons name="location-outline" size={18} color={error ? colors.danger : colors.textTertiary} style={{ marginTop: 10 }} />
        <TextInput
          value={address}
          onChangeText={onChangeAddress}
          placeholder="Street address, apartment, city"
          placeholderTextColor={colors.textTertiary}
          multiline
          style={{ flex: 1, color: colors.textPrimary, fontSize: 15, paddingVertical: 10, minHeight: 44 }}
        />
      </View>
      {error ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="alert-circle" size={14} color={colors.danger} />
          <Text variant="caption" color="danger">
            {error}
          </Text>
        </View>
      ) : (
        <Text variant="caption" color="tertiary">
          Include a street number so your rider can find you.
        </Text>
      )}

      <Text variant="bodyMedium" style={{ marginTop: spacing.sm }}>
        Delivery notes (optional)
      </Text>
      <View
        style={{
          backgroundColor: colors.surfaceElevated,
          borderRadius: radii.md,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        }}
      >
        <TextInput
          value={notes}
          onChangeText={onChangeNotes}
          placeholder="e.g. Leave at the door, ring the bell"
          placeholderTextColor={colors.textTertiary}
          style={{ color: colors.textPrimary, fontSize: 15, minHeight: 22 }}
        />
      </View>
    </View>
  );
}
