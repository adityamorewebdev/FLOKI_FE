import React, { useMemo } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

const GRADIENT_PAIRS: Array<[string, string]> = [
  ['#6C63FF', '#1E2A78'],
  ['#FF6B6B', '#7A1F3D'],
  ['#43C6AC', '#0A4D6A'],
  ['#F7971E', '#3A0A4D'],
  ['#36D1DC', '#1B3A8A'],
  ['#FF9966', '#5B0E2D'],
  ['#A18CD1', '#2B1657'],
  ['#11998E', '#0F2027'],
  ['#FFB75E', '#3D1A66'],
  ['#F953C6', '#2A0845'],
  ['#3A7BD5', '#0A1F44'],
  ['#FFAFBD', '#3D1B3F'],
];

const hashString = (s: string): number => {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
};

const pickInitial = (seed: string): string => {
  const trimmed = (seed || '').trim();
  if (!trimmed) return 'F';
  const firstChar = trimmed.charAt(0);
  return firstChar.toUpperCase();
};

type Props = {
  seed: string;
  size: number;
  style?: StyleProp<ViewStyle>;
  borderRadius?: number;
};

const GradientAvatar: React.FC<Props> = ({ seed, size, style, borderRadius }) => {
  const { primary, secondary, initial } = useMemo(() => {
    const idx = hashString(seed || 'floki') % GRADIENT_PAIRS.length;
    const [a, b] = GRADIENT_PAIRS[idx];
    return { primary: a, secondary: b, initial: pickInitial(seed) };
  }, [seed]);

  const radius = borderRadius ?? size / 2;

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: radius, backgroundColor: primary },
        style,
      ]}
    >
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: secondary,
            opacity: 0.7,
            borderRadius: radius,
            transform: [{ translateY: size * 0.45 }, { skewY: '-22deg' }],
          },
        ]}
      />
      <Text
        style={[
          styles.initial,
          { fontSize: size * 0.42, lineHeight: Math.round(size * 0.42) },
        ]}
        allowFontScaling={false}
      >
        {initial}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.5,
    includeFontPadding: false,
    textAlign: 'center',
    textAlignVertical: 'center',
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    zIndex: 1,
  },
});

export default GradientAvatar;
