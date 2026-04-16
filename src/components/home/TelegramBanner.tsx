import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './HomeStyles';

const TelegramBanner: React.FC = () => {
  return (
    <View style={styles.telegramBanner}>
      <View style={styles.telegramInner}>
        <Text style={styles.telegramTitle}>JOIN OUR TELEGRAM GROUP</Text>

        <View style={styles.telegramBrand}>
          <Text style={styles.bitcoinMark}>₿</Text>

          <View style={styles.telegramBrandBody}>
            <Text style={styles.telegramName}>BIT BY BIT MINERS</Text>
            <Text style={[styles.telegramSub, styles.telegramSubMargin]}>
              DIGITAL SOLUTIONS FOR CRYPTO MINING
            </Text>
          </View>

          <View style={styles.telegramBadge}>
            <Text style={styles.telegramBadgeIcon}>✈</Text>
          </View>
        </View>

        <Text style={styles.telegramLink}>t.me/BitByBitMiners</Text>
      </View>
    </View>
  );
};

export default TelegramBanner;
