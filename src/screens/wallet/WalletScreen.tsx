import React from 'react';
import {SafeAreaView, StatusBar, Text, View} from 'react-native';
import {styles} from './WalletStyles';

const WalletScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#080B14" />
      <View style={styles.container}>
        <Text style={styles.title}>Wallet</Text>
        <Text style={styles.subtitle}>Your balances and transactions</Text>
      </View>
    </SafeAreaView>
  );
};

export default WalletScreen;
