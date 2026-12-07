import {
  BaseIconButton,
  type CustomIconButtonProps,
} from '@/features/core/design-system/components/controls/CustomIconButton/BaseIconButton';
import { components } from '@/features/core/design-system/tokens/dimensions/components';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

export function CustomIconButtonLarge(props: CustomIconButtonProps) {
  return (
    <BaseIconButton {...props} size={props.size ?? components.buttonLargeHeight} iconSize={spacing.TripleAndHalf} />
  );
}
