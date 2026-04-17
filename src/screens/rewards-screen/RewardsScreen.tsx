import React from 'react';
import { SafeAreaView, View, ScrollView } from 'react-native';
import ScreenBackground from '../../components/common/ScreenBackground';
import TopBanner from '../../components/rewards-screen/TopBanner';
import CenterHero from '../../components/rewards-screen/CenterHero';
import RewardGrid from '../../components/rewards-screen/RewardGrid';
import { rewards } from './data';
import { styles } from '../../components/rewards-screen/styles';

const RewardsScreen = () => {
  return (
    <ScreenBackground variant="reward">
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <TopBanner />
            <CenterHero />
            {/* <RewardGrid rewards={rewards} /> */}
          </ScrollView>
        </View>
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default RewardsScreen;
