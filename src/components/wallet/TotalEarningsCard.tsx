import React from 'react';
import {Pressable, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Shimmer from '../common/Shimmer';
import {styles, WALLET_TOKENS} from './styles';

type Props = {
  amount: string;
  ticker?: string;
  footerLabel?: string;
  onPress?: () => void;
  onInfoPress?: () => void;
};

const TotalEarningsCard: React.FC<Props> = ({
  amount,
  ticker = 'FLOKI',
  footerLabel = 'Validated in Valhalla',
  onPress,
  onInfoPress,
}) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${amount} ${ticker}`}>
      {({pressed}) => (
        <View style={[styles.earningsCard, pressed && styles.earningsCardPressed]}>
          {onInfoPress && (
            <Pressable
              style={styles.infoBtn}
              onPress={onInfoPress}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="View recent transactions">
              <MaterialCommunityIcons
                name="information-outline"
                size={20}
                color={WALLET_TOKENS.gold}
              />
            </Pressable>
          )}
          <View style={styles.earningsBody}>
            <Text style={styles.earningsOverline}>{"TOTAL EARNING'S"}</Text>
            <Shimmer style={styles.earningsAmountWrap}>
              <Text
                style={styles.earningsAmount}
                numberOfLines={1}
                adjustsFontSizeToFit>
                {amount}
              </Text>
            </Shimmer>
            <Text style={styles.earningsTicker}>{ticker}</Text>
          </View>
          <View style={styles.earningsFooter}>
            <Text style={styles.earningsFooterText}>{footerLabel}</Text>
            <MaterialCommunityIcons
              name="shield-check"
              size={16}
              color={WALLET_TOKENS.gold}
            />
          </View>
        </View>
      )}
    </Pressable>
  );
};

export default TotalEarningsCard;
