import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { Card } from '../../../design-system/Card';
import { Button } from '../../../design-system/Button';
import { useOrderStore } from '../../orders/store/useOrderStore';
import { useAuthStore } from '../../auth/store/useAuthStore';

const THEME_OPTIONS: { key: 'light' | 'dark' | 'system'; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'light', label: 'Light', icon: 'sunny-outline' },
  { key: 'dark', label: 'Dark', icon: 'moon-outline' },
  { key: 'system', label: 'System', icon: 'phone-portrait-outline' },
];

function SettingsRow({
  icon,
  label,
  right,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  right?: React.ReactNode;
  onPress?: () => void;
}) {
  const { colors, spacing } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.md,
        gap: spacing.md,
        borderBottomWidth: 1,
        borderColor: colors.border,
        opacity: pressed && onPress ? 0.6 : 1,
      })}
    >
      <Ionicons name={icon} size={20} color={colors.textSecondary} />
      <Text variant="body" style={{ flex: 1 }}>
        {label}
      </Text>
      {right ?? <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />}
    </Pressable>
  );
}

export function ProfileScreen() {
  const navigation = useNavigation<any>();
  const { colors, spacing, radii, mode, setMode } = useTheme();
  const insets = useSafeAreaInsets();
  const orders = useOrderStore((s) => s.orders);
  const currentUser = useAuthStore((s) => s.currentUser);
  const logOut = useAuthStore((s) => s.logOut);

  const deliveredCount = orders.filter((o) => o.status === 'delivered').length;
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const initial = currentUser?.name.trim().charAt(0).toUpperCase() || '?';

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingTop: insets.top + spacing.md, paddingHorizontal: spacing.lg, paddingBottom: spacing.huge, gap: spacing.lg }}
    >
      <Text variant="h1">Profile</Text>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: colors.primarySoft,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text variant="h2" color="brand">
              {initial}
            </Text>
          </View>
          <View>
            <Text variant="h3">{currentUser?.name ?? 'Guest'}</Text>
            <Text variant="caption" color="secondary">
              {currentUser?.email ?? ''}
            </Text>
          </View>
        </View>
      </Card>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <Card style={{ flex: 1, alignItems: 'center' }}>
          <Text variant="h1" color="brand">
            {deliveredCount}
          </Text>
          <Text variant="caption" color="secondary">
            Orders delivered
          </Text>
        </Card>
        <Card style={{ flex: 1, alignItems: 'center' }}>
          <Text variant="h1" color="brand">
            ${totalSpent.toFixed(0)}
          </Text>
          <Text variant="caption" color="secondary">
            Total spent
          </Text>
        </Card>
      </View>

      <Card padded={false}>
        <View style={{ padding: spacing.lg, paddingBottom: 0 }}>
          <Text variant="h3" style={{ marginBottom: spacing.xs }}>
            Appearance
          </Text>
        </View>
        <View style={{ flexDirection: 'row', padding: spacing.lg, gap: spacing.sm }}>
          {THEME_OPTIONS.map((option) => {
            const active = mode === option.key;
            return (
              <Pressable
                key={option.key}
                onPress={() => setMode(option.key)}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  gap: 6,
                  paddingVertical: spacing.md,
                  borderRadius: radii.md,
                  backgroundColor: active ? colors.primarySoft : colors.surfaceElevated,
                  borderWidth: active ? 1.5 : 0,
                  borderColor: colors.primary,
                }}
              >
                <Ionicons name={option.icon} size={20} color={active ? colors.primary : colors.textSecondary} />
                <Text variant="caption" color={active ? 'brand' : 'secondary'} weight="semibold">
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card padded={false}>
        <View style={{ paddingHorizontal: spacing.lg }}>
          <SettingsRow icon="location-outline" label="Saved addresses" onPress={() => navigation.navigate('SavedAddresses')} />
          <SettingsRow icon="card-outline" label="Payment methods" />
          <SettingsRow icon="notifications-outline" label="Notifications" />
          <SettingsRow icon="help-circle-outline" label="Help & support" />
        </View>
      </Card>

      <Button label="Log Out" variant="outline" onPress={logOut} />
    </ScrollView>
  );
}
