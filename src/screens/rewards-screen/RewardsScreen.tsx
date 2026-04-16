import React from 'react';
import { SafeAreaView, View, ScrollView } from 'react-native';
import TopBanner from '../../components/rewards-screen/TopBanner';
import CenterHero from '../../components/rewards-screen/CenterHero';
import RewardGrid from '../../components/rewards-screen/RewardGrid';
import { rewards } from './data';
import { styles } from '../../components/rewards-screen/styles';

const RewardsScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <TopBanner />
          <CenterHero />
          <RewardGrid rewards={rewards} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default RewardsScreen;