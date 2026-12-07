import { Fragment } from 'react';
import { type StyleProp, type TextStyle, View, type ViewStyle } from 'react-native';

import {
  ButtonState,
  ButtonType,
  useCustomButtonLogic,
} from '@/features/core/design-system/components/controls/CustomButton/CustomButton.logic';
import { styleButton } from '@/features/core/design-system/components/controls/CustomButton/CustomButton.style';
import { CustomPressable } from '@/features/core/design-system/components/controls/CustomPressable/CustomPressable';
import { CustomSpinner } from '@/features/core/design-system/components/display/CustomSpinner/CustomSpinner';
import { CustomIcon, type IoniconsName } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

export type CustomButtonProps = {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: TextStyle;
  isDisabled?: boolean;
  isLoading?: boolean;
  buttonType?: ButtonType;
  size?: number;
  leftIcon?: IoniconsName;
  rightIcon?: IoniconsName;
  iconSize?: number;
  leftIconStyle?: StyleProp<ViewStyle>;
  rightIconStyle?: StyleProp<ViewStyle>;
};

export function BaseButton({
  title,
  onPress,
  style,
  textStyle,
  isDisabled = false,
  isLoading = false,
  buttonType = ButtonType.Primary,
  size,
  leftIcon,
  rightIcon,
  iconSize = spacing.TripleAndHalf,
  leftIconStyle,
  rightIconStyle,
}: CustomButtonProps) {
  const buttonState = isDisabled ? ButtonState.Disabled : ButtonState.Active;

  const { derived } = useCustomButtonLogic();

  const styles = styleButton(buttonType, buttonState, derived.getButtonStyles, size);

  const iconColor = derived.styleIconColor(buttonType, buttonState);

  return (
    <CustomPressable disabled={isDisabled || isLoading} onPress={onPress} style={[styles.button, style]}>
      <View style={styles.innerContainer}>
        {isLoading ? (
          <CustomSpinner size="small" color={derived.styleSpinnerColor(buttonType)} />
        ) : (
          <Fragment>
            {leftIcon && (
              <CustomIcon name={leftIcon} size={iconSize} style={[styles.leftIcon, leftIconStyle]} color={iconColor} />
            )}
            {title && (
              <CustomText style={[styles.text, textStyle]} text={title} numberOfLines={1} ellipsizeMode="tail" />
            )}
            {rightIcon && (
              <CustomIcon
                name={rightIcon}
                size={iconSize}
                style={[styles.rightIcon, rightIconStyle]}
                color={iconColor}
              />
            )}
          </Fragment>
        )}
      </View>
    </CustomPressable>
  );
}
