import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './styles';

export type TxStatus = 'paid' | 'pending';

type Props = {
  value: TxStatus;
  onChange: (status: TxStatus) => void;
};

const StatusTabs: React.FC<Props> = ({ value, onChange }) => {
  return (
    <View style={styles.tabsWrap}>
      {(['paid', 'pending'] as TxStatus[]).map(key => {
        const active = value === key;
        return (
          <Pressable
            key={key}
            onPress={() => onChange(key)}
            style={[styles.tab, active && styles.tabActive]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            {active && (
              <>
                <View style={styles.premiumGoldButtonBase} pointerEvents="none" />
                <View style={styles.premiumGoldButtonHighlight} pointerEvents="none" />
              </>
            )}
            <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
              {key}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default StatusTabs;
