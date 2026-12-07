import type { FC } from 'react';
import { View } from 'react-native';
import { CustomImage } from '@/features/core/design-system/components/display/CustomImage/CustomImage';
import { style } from '@/features/core/design-system/components/layout/CardWithImage/CardWithImage.style';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';

type CardWithImageProps = {
  title: string;
  description: string;
  icon?: string;
  image?: string;
};
export const CardWithImage: FC<CardWithImageProps> = ({ title, description, icon, image }) => {
  return (
    <View style={style.container}>
      {icon && <CustomText text={icon} style={style.icon} />}
      {image && <CustomImage source={{ uri: image }} style={style.image} />}
      <View style={style.textContainer}>
        <CustomText text={title} style={style.title} />
        <CustomText text={description} style={style.description} />
      </View>
    </View>
  );
};
