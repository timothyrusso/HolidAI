import { CustomSegmentedControl } from '@/features/core/design-system/components/controls/CustomSegmentedControl/CustomSegmentedControl';
import type { CustomSegmentedControlProps } from '@/features/core/design-system/components/controls/CustomSegmentedControl/CustomSegmentedControl.logic';
import { segmentedControlSizes } from '@/features/core/design-system/tokens/dimensions/segmentedControl';

export function CustomSegmentedControlMedium(props: CustomSegmentedControlProps) {
  return <CustomSegmentedControl {...props} size={segmentedControlSizes.medium} />;
}
