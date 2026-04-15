import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import DecorativeFrame from '../../components/home/DecorativeFrame';
import TelegramBanner from '../../components/home/TelegramBanner';
import MiningHero from '../../components/home/MiningHero';
import PromoCards from '../../components/home/PromoCards';
import StatsGrid from '../../components/home/StatsGrid';
import TopHeader from '../../components/home/TopHeader';
import { styles, COLORS } from '../../components/home/HomeStyles';

const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      
      <View style={styles.screenRoot}>
        {/* Background Layer */}
        <DecorativeFrame />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentLayer}>
            {/* Nav / Status Row */}
            <TopHeader />

            {/* CTA Cards Row */}
            <PromoCards />

            {/* Mining Wrap */}
            <MiningHero />

            {/* Stats Grid */}
            <StatsGrid />

            {/* Telegram Banner */}
            <TelegramBanner />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
