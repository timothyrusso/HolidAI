import {
  CustomBlurIconButton,
  type CustomBlurIconButtonProps,
} from '@/features/core/design-system/components/controls/CustomBlurIconButton/CustomBlurIconButton';
import { components } from '@/features/core/design-system/tokens/dimensions/components';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

export function CustomBlurIconButtonLarge(props: CustomBlurIconButtonProps) {
  return <CustomBlurIconButton {...props} size={components.buttonLargeHeight} iconSize={spacing.TripleAndHalf} />;
}
