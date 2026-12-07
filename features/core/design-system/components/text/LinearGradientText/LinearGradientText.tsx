import MaskedView from '@react-native-masked-view/masked-view';
import type { FC } from 'react';
import type { ImageSourcePropType, StyleProp, TextStyle } from 'react-native';
import { View } from 'react-native';
import { CustomImage } from '@/features/core/design-system/components/display/CustomImage/CustomImage';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';
import { styles as stylesFactory } from '@/features/core/design-system/components/text/LinearGradientText/LinearGradientText.style';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

type LinearGradientTextProps = {
  text: string;
  imageSource: ImageSourcePropType | undefined;
  height?: number;
  textStyle?: StyleProp<TextStyle>;
};

export const LinearGradientText: FC<LinearGradientTextProps> = ({
  text,
  imageSource,
  height = spacing.separator160,
  textStyle,
}) => {
  const styles = stylesFactory(height);

  if (!imageSource) return null;

  return (
    <MaskedView
      style={styles.maskedView}
      maskElement={
        <View style={styles.maskElement}>
          <CustomText style={[styles.title, textStyle]} text={text} />
        </View>
      }
    >
      <CustomImage source={imageSource} style={styles.image} useBlur={false} />
    </MaskedView>
  );
};
