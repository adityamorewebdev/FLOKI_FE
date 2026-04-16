// FLOKI_FE\src\screens\splash\Splash.tsx
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import Video, { VideoRef } from 'react-native-video';

const SPLASH_MIN_DURATION_MS = 3000;

type SplashProps = {
  onComplete?: () => void;
};

export default function Splash({ onComplete }: SplashProps) {
  const audioRef = useRef<VideoRef | null>(null);
  const [gifKey, setGifKey] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setGifKey(k => k + 1);

    const timer = setTimeout(() => {
      onCompleteRef.current?.();
    }, SPLASH_MIN_DURATION_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <FastImage
        key={gifKey}
        source={require('../../assets/animations/floki-splash-screen.gif')}
        style={styles.media}
        resizeMode={FastImage.resizeMode.cover}
      />
      <Video
        ref={audioRef}
        source={require('../../assets/sounds/floki_splash_screen.wav')}
        style={styles.hidden}
        paused={false}
        repeat={false}
        onError={e => console.log('[Splash audio] error', e)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  media: {
    width: '100%',
    height: '100%',
  },
  hidden: {
    width: 0,
    height: 0,
  },
});
