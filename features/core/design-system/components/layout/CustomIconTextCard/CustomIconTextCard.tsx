import type { StyleProp, ViewStyle } from 'react-native';
import { CustomIcon, type IoniconsName } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon';
import {
  CustomCard,
  type CustomCardProps,
} from '@/features/core/design-system/components/layout/CustomCard/CustomCard';
import {
  type CustomIconCardLogicProps,
  useCustomIconTextCardLogic,
} from '@/features/core/design-system/components/layout/CustomIconTextCard/CustomIconTextCard.logic';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

export type CustomIconTextCardProps = CustomIconCardLogicProps &
  CustomCardProps & {
    label: string;
    icon: IoniconsName;
    style?: StyleProp<ViewStyle>;
    iconColor?: string;
  };

export const CustomIconTextCard = ({ icon, label, style, iconColor, ...rest }: CustomIconTextCardProps) => {
  const { derived } = useCustomIconTextCardLogic(rest);
  return (
    <CustomCard style={[derived.componentStyle.card, style]} {...rest}>
      <CustomIcon
        style={derived.componentStyle.icon}
        size={spacing.Fourfold}
        name={icon}
        isOutlined
        color={iconColor}
      />
      <CustomText style={derived.componentStyle.label} text={label} numberOfLines={2} ellipsizeMode="tail" />
    </CustomCard>
  );
};
