import React from 'react';
import {SafeAreaView, StatusBar, Text, View} from 'react-native';
import {styles} from './GamesStyles';

const GamesScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#080B14" />
      <View style={styles.container}>
        <Text style={styles.title}>Games</Text>
        <Text style={styles.subtitle}>Play and earn rewards</Text>
      </View>
    </SafeAreaView>
  );
};

export default GamesScreen;
