import {
  CustomBlurButton,
  type CustomBlurButtonProps,
} from '@/features/core/design-system/components/controls/CustomBlurButton/CustomBlurButton';
import { components } from '@/features/core/design-system/tokens/dimensions/components';

export function CustomBlurButtonLarge(props: CustomBlurButtonProps) {
  return <CustomBlurButton {...props} size={components.buttonLargeHeight} />;
}
