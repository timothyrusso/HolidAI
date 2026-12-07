import type { FC, ReactElement } from 'react';
import { Animated, View, type ViewStyle } from 'react-native';
import { style } from '@/features/core/design-system/components/display/AnimatedHeaderImage/AnimatedHeaderImage.style';
import { BaseSkeleton } from '@/features/core/design-system/components/display/BaseSkeleton/BaseSkeleton';
import { CustomImage } from '@/features/core/design-system/components/display/CustomImage/CustomImage';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';
import { images } from '@/features/core/design-system/tokens/dimensions/images';

interface AnimatedHeaderImageProps {
  value: Animated.Value;
  title?: string;
  imageUrl?: string | number;
  imageBlurHash?: string;
  chips?: ReactElement;
  isLoading?: boolean;
  headerIcons?: ReactElement;
  chipsAlignment?: ViewStyle['justifyContent'];
  onError?: (failedUri: string) => void;
}

export const AnimatedHeaderImage: FC<AnimatedHeaderImageProps> = ({
  value,
  imageUrl,
  imageBlurHash,
  title,
  chips,
  isLoading,
  headerIcons,
  chipsAlignment = 'space-between',
  onError,
}) => {
  const HEADER_MAX_HEIGHT = images.fullScreenImageHeight;
  const HEADER_MIN_HEIGHT = images.fullScreenMinImageHeight;
  const SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

  const animatedHeaderHeight = value.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [HEADER_MAX_HEIGHT, HEADER_MIN_HEIGHT],
    extrapolate: 'clamp',
  });

  const animatedOpacity = value.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const styles = style(chipsAlignment, animatedHeaderHeight, animatedOpacity);

  return isLoading ? (
    <BaseSkeleton style={styles.imageSkeleton} />
  ) : (
    <Animated.View style={styles.header}>
      <Animated.View style={styles.titleContainer}>
        <View style={styles.chipsContainer}>
          {title && (
            <CustomText text={title.toUpperCase()} style={styles.title} numberOfLines={2} ellipsizeMode="tail" />
          )}
          <View style={styles.detailsChipRow}>{chips}</View>
        </View>
      </Animated.View>
      <View style={styles.image}>
        {imageUrl && (
          <CustomImage
            source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl}
            style={styles.image}
            placeholder={imageBlurHash ? { blurhash: imageBlurHash } : undefined}
            onError={onError}
          />
        )}
      </View>
      {headerIcons && <View style={styles.iconsContainer}>{headerIcons}</View>}
    </Animated.View>
  );
};
