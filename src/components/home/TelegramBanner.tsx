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
          
          <View style={{ flex: 1 }}>
            <Text style={styles.telegramName}>BIT BY BIT MINERS</Text>
            
            <View style={styles.actionCard}>
              <View style={styles.actionItem}>
                <Text>🚀</Text>
                <Text style={styles.actionText}>Boost</Text>
              </View>
              <View style={styles.actionItem}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>1</Text>
                </View>
                <Text>🎁</Text>
                <Text style={styles.actionText}>Rewards</Text>
              </View>
            </View>

            <Text style={styles.telegramSub}>
              DIGITAL SOLUTIONS FOR CRYPTO MINING
            </Text>
          </View>

          <View style={styles.telegramBadge}>
            <Text style={{ fontSize: 24, color: 'white' }}>✈</Text>
          </View>
        </View>

        <Text style={styles.telegramLink}>t.me/BitByBitMiners</Text>
      </View>
    </View>
  );
};

export default TelegramBanner;
