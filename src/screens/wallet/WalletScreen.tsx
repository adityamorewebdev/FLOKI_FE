import React from 'react';
import {SafeAreaView, StatusBar, Text, View} from 'react-native';
import {styles} from './WalletStyles';
import {palette} from '../../theme';

const WalletScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={palette.shadow} />
      <View style={styles.container}>
        <Text style={styles.title}>Wallet</Text>
        <Text style={styles.subtitle}>Your balances and transactions</Text>
      </View>
    </SafeAreaView>
  );
};

export default WalletScreen;
