import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { styles } from './ShimmerStyles';

const DEFAULT_DURATION = 2200;
const DEFAULT_BAND_WIDTH = 70;
const DEFAULT_ROTATE = '18deg';

type ShimmerProps = {
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  duration?: number;
  bandWidth?: number;
  rotate?: string;
  active?: boolean;
};

/**
 * Reusable shimmer overlay. Wrap any card or button to get a sweeping
 * highlight band across its surface while the screen is focused.
 */
const Shimmer: React.FC<ShimmerProps> = ({
  style,
  children,
  duration = DEFAULT_DURATION,
  bandWidth = DEFAULT_BAND_WIDTH,
  rotate = DEFAULT_ROTATE,
  active = true,
}) => {
  const isFocused = useIsFocused();
  const progress = useRef(new Animated.Value(0)).current;
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!active || !isFocused || width === 0) {
      return;
    }
    progress.setValue(0);
    const anim = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    anim.start();
    return () => anim.stop();
  }, [active, isFocused, width, progress, duration]);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w !== width) {
      setWidth(w);
    }
  };

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-bandWidth, width + bandWidth],
  });

  return (
    <View style={[style, styles.clip]} onLayout={onLayout}>
      {children}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Animated.View
          style={[
            styles.band,
            { transform: [{ translateX }, { rotate }] },
          ]}
        >
          <View style={[styles.bar, styles.edge]} />
          <View style={[styles.bar, styles.soft]} />
          <View style={[styles.bar, styles.core]} />
          <View style={[styles.bar, styles.soft]} />
          <View style={[styles.bar, styles.edge]} />
        </Animated.View>
      </View>
    </View>
  );
};

export default Shimmer;
