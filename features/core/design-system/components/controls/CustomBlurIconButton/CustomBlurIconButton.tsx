import type { RefObject } from 'react';
import { type StyleProp, View, type ViewProps, type ViewStyle } from 'react-native';

import { BlurSurface } from '@/features/core/design-system/components/controls/CustomBlurButton/BlurSurface';
import { useCustomBlurButtonLogic } from '@/features/core/design-system/components/controls/CustomBlurButton/CustomBlurButton.logic';
import { styleBlurIconButton } from '@/features/core/design-system/components/controls/CustomBlurIconButton/CustomBlurIconButton.style';
import { CustomPressable } from '@/features/core/design-system/components/controls/CustomPressable/CustomPressable';
import { CustomSpinner } from '@/features/core/design-system/components/display/CustomSpinner/CustomSpinner';
import { CustomIcon, type IoniconsName } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

export type CustomBlurIconButtonProps = {
  onPress: () => void;
  iconName: IoniconsName;
  style?: StyleProp<ViewStyle>;
  isDisabled?: boolean;
  isLoading?: boolean;
  size?: number;
  iconSize?: number;
  iconStyle?: StyleProp<ViewStyle>;
  /** See `CustomBlurButton`: the `BlurTargetView` ancestor Android blurs. Ignored on iOS. */
  blurTargetRef?: RefObject<View | null>;
} & ViewProps;

export function CustomBlurIconButton({
  onPress,
  iconName,
  style,
  isDisabled = false,
  isLoading = false,
  size,
  iconSize = spacing.TripleAndHalf,
  iconStyle,
  blurTargetRef,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole,
}: CustomBlurIconButtonProps) {
  const { derived } = useCustomBlurButtonLogic({ isDisabled, hasBlurTarget: blurTargetRef !== undefined });

  const styles = styleBlurIconButton({ tintOpacity: derived.blurStyles.tintOpacity, size });

  return (
    <CustomPressable
      disabled={isDisabled || isLoading}
      onPress={onPress}
      style={[styles.button, style]}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityRole={accessibilityRole}
    >
      <BlurSurface
        intensity={derived.blurStyles.intensity}
        canBlur={derived.canBlur}
        surfaceStyle={styles.surface}
        maskStyle={styles.mask}
        blurTargetRef={blurTargetRef}
      >
        <View style={styles.tint} />
        <View style={styles.innerContainer}>
          {isLoading ? (
            <CustomSpinner size="small" color={derived.spinnerColor} />
          ) : (
            <CustomIcon name={iconName} size={iconSize} style={iconStyle} color={derived.blurStyles.contentColor} />
          )}
        </View>
      </BlurSurface>
    </CustomPressable>
  );
}
