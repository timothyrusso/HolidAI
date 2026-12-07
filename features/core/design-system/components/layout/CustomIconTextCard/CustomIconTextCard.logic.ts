import { styles } from '@/features/core/design-system/components/layout/CustomIconTextCard/CustomIconTextCard.style';
import { colors } from '@/features/core/design-system/tokens/colors';

export type CustomIconCardLogicProps = {
  iconBackground?: string;
  selected?: boolean;
};

export const useCustomIconTextCardLogic = ({ selected = false, iconBackground }: CustomIconCardLogicProps) => {
  const iconBackgroundColor = iconBackground ?? colors.purple500;
  const labelColor = selected ? colors.primaryWhite : colors.primaryBlack;

  const componentStyle = styles(labelColor, iconBackgroundColor);

  return {
    derived: {
      componentStyle,
    },
  };
};
