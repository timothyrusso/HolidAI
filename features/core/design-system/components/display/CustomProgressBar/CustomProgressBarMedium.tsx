import { CustomProgressBar } from '@/features/core/design-system/components/display/CustomProgressBar/CustomProgressBar';
import type { CustomProgressBarProps } from '@/features/core/design-system/components/display/CustomProgressBar/CustomProgressBar.logic';
import { progressBarSizes } from '@/features/core/design-system/tokens/dimensions/progressBar';

export function CustomProgressBarMedium(props: CustomProgressBarProps) {
  return <CustomProgressBar {...props} size={progressBarSizes.medium} />;
}
