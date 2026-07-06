import React from 'react';
import { TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { detectCardBrand } from '../../../utils/validation';

export interface CardFormValues {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

export interface CardFormErrors {
  cardholderName?: string | null;
  cardNumber?: string | null;
  expiry?: string | null;
  cvv?: string | null;
}

interface CardPaymentFormProps {
  values: CardFormValues;
  onChange: (values: CardFormValues) => void;
  errors: CardFormErrors;
}

const BRAND_ICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  Visa: 'card',
  Mastercard: 'card',
  Amex: 'card',
  Card: 'card-outline',
};

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | null;
  children: React.ReactNode;
}) {
  const { colors, spacing } = useTheme();
  return (
    <View style={{ gap: spacing.xs, flex: 1 }}>
      <Text variant="caption" weight="semibold" color="secondary">
        {label}
      </Text>
      {children}
      {error ? (
        <Text variant="tiny" color="danger">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

export function CardPaymentForm({ values, onChange, errors }: CardPaymentFormProps) {
  const { colors, radii, spacing } = useTheme();
  const brand = detectCardBrand(values.cardNumber);

  const inputStyle = (hasError?: string | null) => ({
    backgroundColor: colors.surfaceElevated,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: hasError ? colors.danger : 'transparent',
    paddingHorizontal: spacing.md,
    height: 46,
    color: colors.textPrimary,
    fontSize: 15,
  });

  return (
    <View style={{ gap: spacing.md }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <Ionicons name="lock-closed" size={14} color={colors.textTertiary} />
        <Text variant="caption" color="tertiary">
          Payment is simulated for this demo — no real card is charged.
        </Text>
      </View>

      <Field label="Cardholder name" error={errors.cardholderName}>
        <TextInput
          value={values.cardholderName}
          onChangeText={(v) => onChange({ ...values, cardholderName: v })}
          placeholder="Name on card"
          placeholderTextColor={colors.textTertiary}
          autoCapitalize="words"
          style={inputStyle(errors.cardholderName)}
        />
      </Field>

      <Field label="Card number" error={errors.cardNumber}>
        <View style={{ position: 'relative', justifyContent: 'center' }}>
          <TextInput
            value={values.cardNumber}
            onChangeText={(v) => onChange({ ...values, cardNumber: formatCardNumber(v) })}
            placeholder="1234 5678 9012 3456"
            placeholderTextColor={colors.textTertiary}
            keyboardType="number-pad"
            maxLength={19}
            style={[inputStyle(errors.cardNumber), { paddingRight: 40 }]}
          />
          <Ionicons
            name={BRAND_ICON[brand]}
            size={20}
            color={brand === 'Card' ? colors.textTertiary : colors.primary}
            style={{ position: 'absolute', right: spacing.md }}
          />
        </View>
        {brand !== 'Card' && values.cardNumber.length > 0 ? (
          <Text variant="tiny" color="brand">
            {brand}
          </Text>
        ) : null}
      </Field>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <Field label="Expiry" error={errors.expiry}>
          <TextInput
            value={values.expiry}
            onChangeText={(v) => onChange({ ...values, expiry: formatExpiry(v) })}
            placeholder="MM/YY"
            placeholderTextColor={colors.textTertiary}
            keyboardType="number-pad"
            maxLength={5}
            style={inputStyle(errors.expiry)}
          />
        </Field>
        <Field label="CVV" error={errors.cvv}>
          <TextInput
            value={values.cvv}
            onChangeText={(v) => onChange({ ...values, cvv: v.replace(/\D/g, '').slice(0, 4) })}
            placeholder="123"
            placeholderTextColor={colors.textTertiary}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={4}
            style={inputStyle(errors.cvv)}
          />
        </Field>
      </View>
    </View>
  );
}
