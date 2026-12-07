import type { FC } from 'react';
import { View } from 'react-native';
import { ButtonType } from '@/features/core/design-system/components/controls/CustomButton/CustomButton.logic';
import { CustomIconButtonMedium } from '@/features/core/design-system/components/controls/CustomIconButton/CustomIconButtonMedium';
import type { IoniconsName } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon';
import { useCustomHeaderLogic } from '@/features/core/design-system/components/layout/CustomHeader/CustomHeader.logic';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';
import { spacing } from '@/features/core/design-system/tokens/dimensions/spacing';

type CustomHeaderProps = {
  title?: string;
  icon?: IoniconsName;
  onPress?: () => void;
};

export const CustomHeader: FC<CustomHeaderProps> = ({ title, icon, onPress }) => {
  const { derived } = useCustomHeaderLogic();

  return (
    <View style={derived.styleComponent.container}>
      {onPress && icon && (
        <CustomIconButtonMedium
          iconName={icon}
          iconSize={spacing.Quintuple}
          onPress={onPress}
          buttonType={ButtonType.Quaternary}
          style={derived.styleComponent.icon}
        />
      )}
      {title && <CustomText text={title} style={derived.styleComponent.title} />}
    </View>
  );
};
