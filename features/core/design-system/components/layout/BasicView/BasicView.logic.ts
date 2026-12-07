import { Platform, StatusBar, type StyleProp, type ViewStyle } from 'react-native';
import { match } from 'ts-pattern';
import { styles } from '@/features/core/design-system/components/layout/BasicView/BasicView.style';
import { PlatformOS } from '@/features/core/design-system/tokens/PlatformOS';

export type BasicViewProps = {
  isFullScreen?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  viewStyle?: StyleProp<ViewStyle>;
  nameView: string;
  bottomButtonTitle?: string;
  bottomButtonPress?: () => void;
  bottomButtonDisabled?: boolean;
  bottomButtonLoading?: boolean;
  topGradientColor?: string;
  bottomGradientColor?: string;
  statusBarStyle?: 'light' | 'dark';
  hasHeader?: boolean;
};

export const useBasicViewLogic = ({ isFullScreen = false, hasHeader }: BasicViewProps) => {
  const paddingTop = match({ isFullScreen, platform: Platform.OS })
    .with({ isFullScreen: false, platform: PlatformOS.android }, () =>
      !hasHeader ? 0 : (StatusBar.currentHeight ?? 0),
    )
    .otherwise(() => 0);

  const componentStyle = styles(paddingTop);

  return {
    derived: {
      componentStyle,
    },
  };
};

export default useBasicViewLogic;
