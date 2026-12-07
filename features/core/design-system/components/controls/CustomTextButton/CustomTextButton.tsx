import type { FC } from 'react';
import { Pressable, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { styles } from '@/features/core/design-system/components/controls/CustomTextButton/CustomTextButton.style';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';

type CustomTextButtonProps = {
  onPress: () => void;
  title: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export const CustomTextButton: FC<CustomTextButtonProps> = ({ onPress, title, style, textStyle }) => {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.main, style, pressed && styles.pressed]}>
      <CustomText text={title} style={textStyle} />
    </Pressable>
  );
};
