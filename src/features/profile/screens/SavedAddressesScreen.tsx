import React, { useState } from 'react';
import { FlatList, Pressable, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Card } from '../../../design-system/Card';
import { Button } from '../../../design-system/Button';
import { EmptyState } from '../../../design-system/EmptyState';
import { useAddressStore } from '../store/useAddressStore';
import { validateAddress, validateName } from '../../../utils/validation';

export function SavedAddressesScreen() {
  const navigation = useNavigation<any>();
  const { colors, spacing, radii } = useTheme();
  const insets = useSafeAreaInsets();

  const addresses = useAddressStore((s) => s.addresses);
  const addAddress = useAddressStore((s) => s.addAddress);
  const removeAddress = useAddressStore((s) => s.removeAddress);

  const [isAdding, setIsAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [address, setAddress] = useState('');
  const [labelError, setLabelError] = useState<string | null>(null);
  const [addressError, setAddressError] = useState<string | null>(null);

  const handleSave = () => {
    const labelResult = validateName(label);
    const addressResult = validateAddress(address);
    setLabelError(labelResult.valid ? null : labelResult.error ?? null);
    setAddressError(addressResult.valid ? null : addressResult.error ?? null);
    if (!labelResult.valid || !addressResult.valid) return;

    addAddress(label, address);
    setLabel('');
    setAddress('');
    setIsAdding(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.md,
          paddingTop: insets.top + spacing.sm,
          paddingHorizontal: spacing.lg,
          paddingBottom: spacing.md,
        }}
      >
        <Ionicons name="arrow-back" size={22} color={colors.textPrimary} onPress={() => navigation.goBack()} />
        <Text variant="h2" style={{ flex: 1 }}>
          Saved Addresses
        </Text>
        <Ionicons
          name={isAdding ? 'close' : 'add'}
          size={24}
          color={colors.primary}
          onPress={() => setIsAdding((v) => !v)}
        />
      </View>

      <FlatList
        data={addresses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, flexGrow: 1 }}
        ListHeaderComponent={
          isAdding ? (
            <Card style={{ marginBottom: spacing.md }}>
              <View style={{ gap: spacing.sm }}>
                <Text variant="caption" weight="semibold" color="secondary">
                  Label
                </Text>
                <TextInput
                  value={label}
                  onChangeText={(v) => {
                    setLabel(v);
                    if (labelError) setLabelError(null);
                  }}
                  placeholder="e.g. Home, Work"
                  placeholderTextColor={colors.textTertiary}
                  style={{
                    backgroundColor: colors.surfaceElevated,
                    borderRadius: radii.md,
                    borderWidth: 1.5,
                    borderColor: labelError ? colors.danger : 'transparent',
                    paddingHorizontal: spacing.md,
                    height: 44,
                    color: colors.textPrimary,
                  }}
                />
                {labelError ? (
                  <Text variant="tiny" color="danger">
                    {labelError}
                  </Text>
                ) : null}

                <Text variant="caption" weight="semibold" color="secondary" style={{ marginTop: spacing.xs }}>
                  Address
                </Text>
                <TextInput
                  value={address}
                  onChangeText={(v) => {
                    setAddress(v);
                    if (addressError) setAddressError(null);
                  }}
                  placeholder="Street address, apartment, city"
                  placeholderTextColor={colors.textTertiary}
                  multiline
                  style={{
                    backgroundColor: colors.surfaceElevated,
                    borderRadius: radii.md,
                    borderWidth: 1.5,
                    borderColor: addressError ? colors.danger : 'transparent',
                    paddingHorizontal: spacing.md,
                    paddingVertical: spacing.sm,
                    minHeight: 44,
                    color: colors.textPrimary,
                  }}
                />
                {addressError ? (
                  <Text variant="tiny" color="danger">
                    {addressError}
                  </Text>
                ) : null}

                <Button label="Save Address" onPress={handleSave} fullWidth size="sm" style={{ marginTop: spacing.sm }} />
              </View>
            </Card>
          ) : null
        }
        renderItem={({ item }) => (
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.primarySoft,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="location" size={18} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="bodyMedium">{item.label}</Text>
              <Text variant="caption" color="secondary">
                {item.address}
              </Text>
            </View>
            <Pressable onPress={() => removeAddress(item.id)} hitSlop={8}>
              <Ionicons name="trash-outline" size={18} color={colors.textTertiary} />
            </Pressable>
          </Card>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="location-outline"
            title="No saved addresses"
            message="Add a delivery address to reuse it at checkout."
            actionLabel="Add address"
            onAction={() => setIsAdding(true)}
          />
        }
      />
    </View>
  );
}
