import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { CustomPressable } from '@/features/core/design-system/components/controls/CustomPressable/CustomPressable';
import {
  type CustomSegmentedControlProps,
  SegmentedControlThumbFill,
  useCustomSegmentedControlLogic,
} from '@/features/core/design-system/components/controls/CustomSegmentedControl/CustomSegmentedControl.logic';
import { customSegmentedControlStyles } from '@/features/core/design-system/components/controls/CustomSegmentedControl/CustomSegmentedControl.style';
import { CustomIcon } from '@/features/core/design-system/components/icons/CustomIcon/CustomIcon';
import type { SegmentedControlSize } from '@/features/core/design-system/tokens/dimensions/segmentedControl';

const NO_PRESS_SCALE = 1;

type CustomSegmentedControlInternalProps = CustomSegmentedControlProps & {
  size: SegmentedControlSize;
};

export const CustomSegmentedControl = ({
  segments,
  selectedIndex,
  onChange,
  thumbFill = SegmentedControlThumbFill.White,
  isDisabled = false,
  style,
  size,
}: CustomSegmentedControlInternalProps) => {
  const { state, derived, effects } = useCustomSegmentedControlLogic({
    segmentCount: segments.length,
    selectedIndex,
    onChange,
    thumbFill,
    isDisabled,
  });

  const styles = customSegmentedControlStyles({
    size,
    segmentCount: segments.length,
    controlColors: derived.controlColors,
    isDisabled,
  });

  return (
    <View style={[styles.track, style]} accessibilityRole="tablist">
      <View style={styles.inner} onLayout={effects.onTrackLayout}>
        <Animated.View
          style={[styles.thumb, derived.thumbAnimatedStyle]}
          pointerEvents="none"
          aria-hidden
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        />
        {segments.map((segment, index) => (
          <CustomPressable
            key={segment.label}
            style={styles.segment}
            scaleValue={NO_PRESS_SCALE}
            disabled={isDisabled}
            onPress={() => effects.onSegmentPress(index)}
            accessibilityRole="tab"
            accessibilityLabel={state.t(segment.label)}
            accessibilityState={{ selected: derived.isSelected(index), disabled: isDisabled }}
            aria-selected={derived.isSelected(index)}
          >
            <Animated.View style={[styles.segmentContent, derived.contentAnimatedStyles[index]]}>
              {segment.icon && (
                <View style={styles.iconStack}>
                  <CustomIcon
                    name={segment.icon}
                    size={size.iconSize}
                    color={derived.controlColors.unselectedContentColor}
                  />
                  <Animated.View
                    style={[styles.iconOverlay, derived.iconOverlayAnimatedStyles[index]]}
                    pointerEvents="none"
                    aria-hidden
                    accessibilityElementsHidden
                    importantForAccessibility="no-hide-descendants"
                  >
                    <CustomIcon
                      name={segment.icon}
                      size={size.iconSize}
                      color={derived.controlColors.selectedContentColor}
                    />
                  </Animated.View>
                </View>
              )}
              <Animated.Text
                style={[styles.label, derived.labelAnimatedStyles[index]]}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {state.t(segment.label)}
              </Animated.Text>
            </Animated.View>
          </CustomPressable>
        ))}
      </View>
    </View>
  );
};
