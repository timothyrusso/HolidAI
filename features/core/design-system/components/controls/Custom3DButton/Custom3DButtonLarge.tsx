import {
  Custom3DButton,
  type Custom3DButtonProps,
} from '@/features/core/design-system/components/controls/Custom3DButton/Custom3DButton';
import { raisedButtonSizes } from '@/features/core/design-system/tokens/dimensions/raisedButton';

export function Custom3DButtonLarge(props: Custom3DButtonProps) {
  return <Custom3DButton {...props} size={raisedButtonSizes.large} />;
}
