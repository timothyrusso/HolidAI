import { StyleSheet, type ViewStyle } from 'react-native';

import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';
import { opacity } from '@/features/core/design-system/tokens/opacity';

export type CustomCardStyle = {
  backgroundColor: ViewStyle['backgroundColor'];
  borderColor: ViewStyle['borderColor'];
  borderWidth: ViewStyle['borderWidth'];
};

export const styles = ({ backgroundColor, borderColor, borderWidth }: CustomCardStyle) =>
  StyleSheet.create({
    pressable: {
      borderWidth,
      borderRadius: spacing.Fourfold,
      backgroundColor,
      borderColor,
    },
    pressed: {
      opacity: opacity.opacity60,
    },
  });
