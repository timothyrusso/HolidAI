import { styles } from '@/features/core/design-system/components/controls/CustomNumberButton/CustomNumberButton.style';
import { colors } from '@/features/core/design-system/tokens/colors';

export type CustomNumberButtonLogicProps = {
  selected?: boolean;
};

export const useCustomNumberButtonLogic = ({ selected = false }: CustomNumberButtonLogicProps) => {
  const labelColor = selected ? colors.primaryWhite : colors.primaryBlack;

  const componentStyle = styles(labelColor);

  return {
    derived: {
      componentStyle,
    },
  };
};
