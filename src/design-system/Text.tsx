import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { fontSize, fontWeight } from './tokens';

type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'bodyLarge' | 'body' | 'bodyMedium' | 'caption' | 'tiny';
type Color = 'primary' | 'secondary' | 'tertiary' | 'inverse' | 'brand' | 'success' | 'warning' | 'danger';

interface TextProps extends RNTextProps {
  variant?: Variant;
  color?: Color;
  weight?: keyof typeof fontWeight;
  align?: 'left' | 'center' | 'right';
}

const variantStyles: Record<Variant, { size: number; weight: string }> = {
  display: { size: fontSize.display, weight: fontWeight.bold },
  h1: { size: fontSize.h1, weight: fontWeight.bold },
  h2: { size: fontSize.h2, weight: fontWeight.bold },
  h3: { size: fontSize.h3, weight: fontWeight.semibold },
  bodyLarge: { size: fontSize.bodyLarge, weight: fontWeight.regular },
  body: { size: fontSize.body, weight: fontWeight.regular },
  bodyMedium: { size: fontSize.body, weight: fontWeight.semibold },
  caption: { size: fontSize.caption, weight: fontWeight.regular },
  tiny: { size: fontSize.tiny, weight: fontWeight.medium },
};

export function Text({ variant = 'body', color = 'primary', weight, align, style, ...rest }: TextProps) {
  const { colors } = useTheme();
  const colorMap: Record<Color, string> = {
    primary: colors.textPrimary,
    secondary: colors.textSecondary,
    tertiary: colors.textTertiary,
    inverse: colors.textInverse,
    brand: colors.primary,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger,
  };

  const v = variantStyles[variant];

  return (
    <RNText
      style={[
        {
          fontSize: v.size,
          fontWeight: (weight ? fontWeight[weight] : v.weight) as any,
          color: colorMap[color],
          textAlign: align,
        },
        style,
      ]}
      {...rest}
    />
  );
}
