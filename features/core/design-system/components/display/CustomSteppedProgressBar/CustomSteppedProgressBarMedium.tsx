import { CustomSteppedProgressBar } from '@/features/core/design-system/components/display/CustomSteppedProgressBar/CustomSteppedProgressBar';
import type { CustomSteppedProgressBarProps } from '@/features/core/design-system/components/display/CustomSteppedProgressBar/CustomSteppedProgressBar.logic';
import { steppedProgressBarSizes } from '@/features/core/design-system/tokens/dimensions/progressBar';

export function CustomSteppedProgressBarMedium(props: CustomSteppedProgressBarProps) {
  return <CustomSteppedProgressBar {...props} size={steppedProgressBarSizes.medium} />;
}
