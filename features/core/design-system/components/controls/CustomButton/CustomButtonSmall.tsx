import {
  BaseButton,
  type CustomButtonProps,
} from '@/features/core/design-system/components/controls/CustomButton/BaseButton';
import { components } from '@/features/core/design-system/tokens/dimensions/components';

export function CustomButtonSmall(props: CustomButtonProps) {
  return <BaseButton {...props} size={components.buttonSmallHeight} />;
}
