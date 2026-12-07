import type { FC } from 'react';
import { View } from 'react-native';
import { ButtonType } from '@/features/core/design-system/components/controls/CustomButton/CustomButton.logic';
import { CustomIconButtonMedium } from '@/features/core/design-system/components/controls/CustomIconButton/CustomIconButtonMedium';
import { styles } from '@/features/core/design-system/components/layout/BottomSheetHeader/BottomSheetHeader.style';
import { CustomText } from '@/features/core/design-system/components/text/CustomText/CustomText';
import { icons } from '@/features/core/design-system/tokens/icons';

type BottomSheetHeaderProps = {
  title: string;
  onClose: () => void;
};

export const BottomSheetHeader: FC<BottomSheetHeaderProps> = ({ title, onClose }) => (
  <View style={styles.container}>
    <CustomText text={title} style={styles.title} numberOfLines={2} ellipsizeMode="tail" />
    <CustomIconButtonMedium iconName={icons.close} buttonType={ButtonType.Quaternary} onPress={onClose} />
  </View>
);
