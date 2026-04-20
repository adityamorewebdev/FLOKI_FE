import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Animated, Easing, StyleProp, View, ViewStyle} from 'react-native';
import {styles as shimmerStyles} from './ShimmerStyles';

type Props = {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  duration?: number;
};

const Shimmer: React.FC<Props> = ({children, style, duration = 2200}) => {
  const [layout, setLayout] = useState({width: 0, height: 0});
  const translateX = useRef(new Animated.Value(-120)).current;

  useEffect(() => {
    if (layout.width <= 0) {
      return;
    }

    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: layout.width + 120,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    translateX.setValue(-120);
    animation.start();

    return () => {
      animation.stop();
      translateX.stopAnimation();
    };
  }, [duration, layout.width, translateX]);

  const bandStyle = useMemo(
    () => [
      shimmerStyles.band,
      {
        top: -layout.height * 0.35,
        bottom: -layout.height * 0.35,
        transform: [{translateX}, {rotate: '18deg'}],
      },
    ],
    [layout.height, translateX],
  );

  return (
    <View
      style={[style, shimmerStyles.clip]}
      onLayout={event => setLayout(event.nativeEvent.layout)}>
      {children}
      {layout.width > 0 ? (
        <Animated.View pointerEvents="none" style={bandStyle}>
          <View style={[shimmerStyles.bar, shimmerStyles.edge]} />
          <View style={[shimmerStyles.bar, shimmerStyles.soft]} />
          <View style={[shimmerStyles.bar, shimmerStyles.core]} />
          <View style={[shimmerStyles.bar, shimmerStyles.soft]} />
          <View style={[shimmerStyles.bar, shimmerStyles.edge]} />
        </Animated.View>
      ) : null}
    </View>
  );
};

export default Shimmer;
