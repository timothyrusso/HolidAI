import { StyleSheet } from 'react-native';
import { fontSize } from '@/features/core/design-system/tokens/dimensions/fontSize';
import { fontFamily } from '@/features/core/design-system/tokens/fontFamily';

export const styles = StyleSheet.create({
  text: {
    fontFamily: fontFamily.interRegular,
    fontSize: fontSize.SM,
  },
});
