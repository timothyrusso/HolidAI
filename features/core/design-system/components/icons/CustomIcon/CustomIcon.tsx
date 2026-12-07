import { Ionicons } from '@react-native-vector-icons/ionicons';
import type { ComponentProps } from 'react';
import type { ViewProps } from 'react-native';
import { type GestureResponderEvent, type OpaqueColorValue, type StyleProp, View, type ViewStyle } from 'react-native';
import { styles } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon.style';

export const DEFAULT_ICON_SIZE = 30;

export type IoniconsName = ComponentProps<typeof Ionicons>['name'];

export type CustomIconProps = {
  disabled?: boolean;
  onPress?: ((event: GestureResponderEvent) => void) | undefined;
  size?: number | undefined;
  name: IoniconsName;
  color?: string | OpaqueColorValue | undefined;
  style?: StyleProp<ViewStyle>;
  isDarkThemed?: boolean;
  isOutlined?: boolean;
} & ViewProps;

export const CustomIcon = ({
  disabled = false,
  onPress,
  name,
  size = DEFAULT_ICON_SIZE,
  color,
  style = {},
  isOutlined,
}: CustomIconProps) => {
  return (
    <View style={[styles().icon, isOutlined && styles().iconOutline, style]}>
      <Ionicons
        name={name}
        size={size}
        color={color}
        onPress={onPress}
        disabled={disabled}
        style={[styles().icon, styles(size).iconSize]}
      />
    </View>
  );
};
