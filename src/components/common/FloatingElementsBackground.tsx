import React, { useEffect, useRef, useMemo } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../theme/premiumTheme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const ELEMENT_TYPES = [
  { icon: 'trophy-outline', color: '#FFD700', sizeRange: [12, 20] },
  { icon: 'star-four-points', color: '#FFFACD', sizeRange: [8, 15] },
  { icon: 'bitcoin', color: '#E6C86A', sizeRange: [14, 22] },
  { icon: 'star-outline', color: '#F7EBC4', sizeRange: [10, 16] },
  { icon: 'currency-usd-circle-outline', color: '#B8860B', sizeRange: [12, 18] },
];

const FloatingElement = ({ index }: { index: number }) => {
  const type = useMemo(() => ELEMENT_TYPES[index % ELEMENT_TYPES.length], [index]);
  const size = useMemo(() => Math.random() * (type.sizeRange[1] - type.sizeRange[0]) + type.sizeRange[0], [type]);

  const animX = useRef(new Animated.Value(Math.random() * SCREEN_WIDTH)).current;
  const animY = useRef(new Animated.Value(Math.random() * SCREEN_HEIGHT)).current;
  const animOpacity = useRef(new Animated.Value(0)).current;
  const animRotate = useRef(new Animated.Value(0)).current;
  const animScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const moveDuration = Math.random() * 20000 + 20000;
    const shimmerDuration = Math.random() * 3000 + 2000;

    // Movement Loop
    const startMovement = () => {
      const targetX = Math.random() * SCREEN_WIDTH;
      const targetY = Math.random() * SCREEN_HEIGHT;

      Animated.parallel([
        Animated.timing(animX, {
          toValue: targetX,
          duration: moveDuration,
          useNativeDriver: true,
        }),
        Animated.timing(animY, {
          toValue: targetY,
          duration: moveDuration,
          useNativeDriver: true,
        }),
        Animated.timing(animRotate, {
          toValue: 1,
          duration: moveDuration,
          useNativeDriver: true,
        }),
      ]).start(() => {
        animRotate.setValue(0);
        startMovement();
      });
    };

    // Shimmer/Pulse Loop
    const startShimmer = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(animOpacity, {
              toValue: 0.45,
              duration: shimmerDuration,
              useNativeDriver: true,
            }),
            Animated.timing(animScale, {
              toValue: 1.15,
              duration: shimmerDuration,
              useNativeDriver: true,
            }),
          ]),
          Animated.parallel([
            Animated.timing(animOpacity, {
              toValue: 0.15,
              duration: shimmerDuration,
              useNativeDriver: true,
            }),
            Animated.timing(animScale, {
              toValue: 0.9,
              duration: shimmerDuration,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();
    };

    startMovement();
    startShimmer();
  }, [animX, animY, animRotate, animOpacity, animScale]);

  const rotation = animRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={[
        styles.floatingElement,
        {
          transform: [
            { translateX: animX },
            { translateY: animY },
            { rotate: rotation },
            { scale: animScale },
          ],
          opacity: animOpacity,
        },
      ]}
    >
      <MaterialCommunityIcons
        name={type.icon as any}
        size={size}
        color={type.color}
        style={styles.glowEffect}
      />
    </Animated.View>
  );
};

const FloatingElementsBackground = () => {
  const elements = useMemo(() => Array.from({ length: 30 }), []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Premium Deep Gradient Background */}
      <View style={styles.gradientContainer}>
        <View style={styles.baseColor} />
        <View style={styles.radialGlowPrimary} />
        <View style={styles.radialGlowSecondary} />
      </View>

      {/* Floating Rewards Layer */}
      {elements.map((_, i) => (
        <FloatingElement key={i} index={i} />
      ))}

      {/* Final Polish Layers */}
      <View style={styles.noiseOverlay} />
      <View style={styles.vignette} />
    </View>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#020617', // premiumColors.ink
  },
  baseColor: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#030814', // premiumColors.night
  },
  radialGlowPrimary: {
    position: 'absolute',
    top: -SCREEN_HEIGHT * 0.2,
    left: -SCREEN_WIDTH * 0.5,
    width: SCREEN_WIDTH * 2,
    height: SCREEN_HEIGHT * 0.8,
    backgroundColor: '#071226', // premiumColors.deepNavy
    borderRadius: SCREEN_WIDTH,
    opacity: 0.8,
    transform: [{ scaleY: 1.2 }],
  },
  radialGlowSecondary: {
    position: 'absolute',
    bottom: -SCREEN_HEIGHT * 0.3,
    right: -SCREEN_WIDTH * 0.4,
    width: SCREEN_WIDTH * 1.5,
    height: SCREEN_HEIGHT * 0.7,
    backgroundColor: '#040B1A', // premiumColors.navy
    borderRadius: SCREEN_WIDTH,
    opacity: 0.6,
  },
  floatingElement: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 0,
  },
  glowEffect: {
    // Reduced shadow for better performance
    textShadowColor: 'rgba(230, 200, 106, 0.2)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
  noiseOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'transparent',
    opacity: 0.03,
  },
  vignette: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'transparent',
    borderColor: 'rgba(0,0,0,0.4)',
    borderWidth: 0,
    // Custom vignette effect using shadow or just overlay
  },
});

export default FloatingElementsBackground;
