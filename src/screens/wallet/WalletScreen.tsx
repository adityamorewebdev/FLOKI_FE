import React, {useState} from 'react';
import {SafeAreaView, ScrollView, StatusBar, View} from 'react-native';
import ScreenBackground from '../../components/common/ScreenBackground';
import TotalEarningsCard from '../../components/wallet/TotalEarningsCard';
import LockedButton from '../../components/wallet/LockedButton';
import DragonHoardBanner from '../../components/wallet/DragonHoardBanner';
import StatusTabs, {TxStatus} from '../../components/wallet/StatusTabs';
import TransactionHistory from '../../components/wallet/TransactionHistory';
import {styles} from './WalletStyles';
import {palette} from '../../theme';

const WalletScreen: React.FC = () => {
  const [status, setStatus] = useState<TxStatus>('paid');

  return (
    <ScreenBackground variant="wallet">
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={palette.shadow} />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            {/* <TotalEarningsCard amount="0.00" /> */}
          </View>

          <View style={styles.sectionTight}>
            {/* <LockedButton /> */}
          </View>

          <View style={styles.section}>
            {/* <DragonHoardBanner /> */}
          </View>

          <View style={styles.sectionTight}>
            {/* <StatusTabs value={status} onChange={setStatus} /> */}
          </View>

          <View style={styles.section}>
            {/* <TransactionHistory isEmpty /> */}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default WalletScreen;
