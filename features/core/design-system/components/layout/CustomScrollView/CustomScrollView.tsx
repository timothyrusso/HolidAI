import type { FC, PropsWithChildren } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent, StyleProp, ViewStyle } from 'react-native';
import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useCustomScrollViewLogic } from '@/features/core/design-system/components/layout/CustomScrollView/CustomScrollView.logic';
import { styles } from '@/features/core/design-system/components/layout/CustomScrollView/CustomScrollView.style';

type CustomScrollViewProps = {
  isDarkThemed?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  childrenStyle?: StyleProp<ViewStyle>;
  resetScroll?: boolean;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  scrollEventThrottle?: number;
};

export const CustomScrollView: FC<PropsWithChildren<CustomScrollViewProps>> = ({
  style,
  contentContainerStyle,
  childrenStyle,
  children,
  resetScroll = false,
  onScroll,
  scrollEventThrottle,
}) => {
  const { state, derived, effects } = useCustomScrollViewLogic(resetScroll);

  return (
    <View style={styles.container}>
      <ScrollView
        ref={state.scrollViewRef}
        onContentSizeChange={effects.scrollToTop}
        style={[styles.basicScrollView, style]}
        automaticallyAdjustKeyboardInsets={true}
        contentContainerStyle={[styles.basicContentStyle, contentContainerStyle]}
        keyboardShouldPersistTaps={'handled'}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={scrollEventThrottle}
      >
        <View style={[styles.basicView, styles.childrenContainer, childrenStyle]}>{children}</View>
      </ScrollView>
      <Animated.View style={derived.keyboardViewStyle} />
    </View>
  );
};
