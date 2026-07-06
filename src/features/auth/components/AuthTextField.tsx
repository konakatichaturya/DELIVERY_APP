import React, { useState } from 'react';
import { TextInput, View, TextInputProps, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';

interface AuthTextFieldProps extends Pick<TextInputProps, 'autoCapitalize' | 'keyboardType' | 'autoComplete'> {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  error?: string | null;
  secureTextEntry?: boolean;
}

export function AuthTextField({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  error,
  secureTextEntry,
  autoCapitalize = 'none',
  keyboardType,
  autoComplete,
}: AuthTextFieldProps) {
  const { colors, radii, spacing } = useTheme();
  const [hidden, setHidden] = useState(!!secureTextEntry);

  return (
    <View style={{ gap: spacing.xs }}>
      <Text variant="caption" weight="semibold" color="secondary">
        {label}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.surfaceElevated,
          borderRadius: radii.md,
          borderWidth: 1.5,
          borderColor: error ? colors.danger : 'transparent',
          paddingHorizontal: spacing.sm + 2,
          height: 42,
          gap: spacing.sm,
        }}
      >
        <Ionicons name={icon} size={16} color={error ? colors.danger : colors.textTertiary} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          secureTextEntry={hidden}
          autoCapitalize={autoCapitalize}
          keyboardType={keyboardType}
          autoComplete={autoComplete}
          autoCorrect={false}
          style={{ flex: 1, color: colors.textPrimary, fontSize: 14 }}
        />
        {secureTextEntry && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={16} color={colors.textTertiary} />
          </Pressable>
        )}
      </View>
      {error ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="alert-circle" size={13} color={colors.danger} />
          <Text variant="tiny" color="danger">
            {error}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
