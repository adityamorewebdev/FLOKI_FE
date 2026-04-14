// FLOKI_FE\src\screens\splash\Splash.tsx
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import Video, { VideoRef } from 'react-native-video';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/authTypes';
import auth from '@react-native-firebase/auth';

type SplashProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Splash'>;
};

export default function Splash({ navigation }: SplashProps) {
  const audioRef = useRef<VideoRef | null>(null);
  const [gifKey, setGifKey] = useState(0);

  useEffect(() => {
    // Restart GIF on mount
    setGifKey(k => k + 1);

    // Check authentication state
    const checkAuthState = () => {
      const currentUser = auth().currentUser;
      if (currentUser) {
        // User is authenticated, go to Home
        navigation.replace('Home');
      } else {
        // User not authenticated, go to Login
        navigation.replace('Login');
      }
    };

    // Navigate after exactly 3 seconds
    const timer = setTimeout(() => {
      checkAuthState();
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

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
