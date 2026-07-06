import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { formatCurrency } from '../../../utils/formatting';

interface CartSummaryProps {
  subtotal: number;
  deliveryFee: number;
  total: number;
}

function Row({ label, value, emphasis }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text variant={emphasis ? 'bodyMedium' : 'body'} color={emphasis ? 'primary' : 'secondary'}>
        {label}
      </Text>
      <Text variant={emphasis ? 'h3' : 'body'} color="primary">
        {value}
      </Text>
    </View>
  );
}

export function CartSummary({ subtotal, deliveryFee, total }: CartSummaryProps) {
  const { spacing, colors } = useTheme();

  return (
    <View style={{ gap: spacing.sm }}>
      <Row label="Subtotal" value={formatCurrency(subtotal)} />
      <Row label="Delivery fee" value={deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)} />
      <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.xs }} />
      <Row label="Total" value={formatCurrency(total)} emphasis />
    </View>
  );
}
