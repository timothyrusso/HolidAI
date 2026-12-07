import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import type { ImageSourcePropType } from 'react-native';
import { View } from 'react-native';
import { styles as badgeStyle } from '@/features/core/design-system/components/display/Badge/Badge.style';
import { CustomImage } from '@/features/core/design-system/components/display/CustomImage/CustomImage';
import { CustomIcon } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';
import { colors } from '@/features/core/design-system/tokens/colors';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';
import { icons } from '@/features/core/design-system/tokens/icons';

type BadgeProps = {
  label: string;
  image: ImageSourcePropType;
  backgroundColor: string;
  active: boolean;
};

export const Badge: FC<BadgeProps> = ({ label, image, backgroundColor, active }) => {
  const { t } = useTranslation();
  const styles = badgeStyle(active, backgroundColor);

  return (
    <View style={styles.container}>
      <View style={styles.circleWrapper}>
        <View style={styles.circle}>
          <CustomImage source={image} style={styles.badgeImage} accessibilityLabel={t(label)} />
        </View>
        <View style={styles.checkBadge}>
          <CustomIcon
            name={active ? icons.success : icons.closeCircle}
            size={spacing.TripleAndHalf}
            color={active ? colors.lime700 : colors.red500}
          />
        </View>
      </View>
      <CustomText text={label.toLocaleUpperCase()} style={styles.label} />
    </View>
  );
};
