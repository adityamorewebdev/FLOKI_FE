import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Shimmer from '../common/Shimmer';
import { styles, WALLET_TOKENS } from './styles';

type Props = {
  amount: string;
  ticker?: string;
  footerLabel?: string;
};

const TotalEarningsCard: React.FC<Props> = ({
  amount,
  ticker = 'FLOKI',
  footerLabel = 'Validated in Valhalla',
}) => {
  return (
    <Shimmer style={styles.earningsCard}>
      <View style={styles.earningsBody}>
        <Text style={styles.earningsOverline}>{"TOTAL EARNING'S"}</Text>
        <Text
          style={styles.earningsAmount}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {amount}
        </Text>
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
    </Shimmer>
  );
};

export default TotalEarningsCard;
