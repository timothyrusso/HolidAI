import { Fragment } from 'react';
import { View } from 'react-native';

import { BlurSurface } from '@/features/core/design-system/components/controls/CustomBlurButton/BlurSurface';
import {
  type CustomTagProps,
  useCustomTagLogic,
} from '@/features/core/design-system/components/display/CustomTag/CustomTag.logic';
import { styleTag } from '@/features/core/design-system/components/display/CustomTag/CustomTag.style';
import { CustomIcon } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';

export const CustomTag = (props: CustomTagProps) => {
  const { derived } = useCustomTagLogic(props);

  const { title, icon, accessibilityLabel, uppercase = true } = props;

  const styles = styleTag({
    tagSize: derived.tagSize,
    tagColors: derived.tagColors,
    isIconOnly: derived.isIconOnly,
  });

  return (
    <View style={styles.container} accessible={derived.isAccessibilityElement} accessibilityLabel={accessibilityLabel}>
      {derived.isBlur ? (
        <Fragment>
          <BlurSurface
            intensity={derived.intensity}
            canBlur={derived.canBlur}
            surfaceStyle={styles.surface}
            maskStyle={styles.mask}
            blurTargetRef={props.blurTargetRef}
          >
            <View style={styles.tint} />
          </BlurSurface>
          <View style={styles.blurBorder} />
        </Fragment>
      ) : (
        <View style={styles.solidBorder} />
      )}
      {icon && (
        <View
          aria-hidden={derived.isIconDecorative}
          accessibilityElementsHidden={derived.isIconDecorative}
          importantForAccessibility={derived.isIconDecorative ? 'no-hide-descendants' : 'auto'}
        >
          <CustomIcon name={icon} size={derived.tagSize.iconSize} color={derived.tagColors.content} />
        </View>
      )}
      {title !== undefined && (
        <CustomText
          text={title}
          style={[styles.title, uppercase && styles.titleUppercase]}
          numberOfLines={1}
          ellipsizeMode="tail"
        />
      )}
    </View>
  );
};
