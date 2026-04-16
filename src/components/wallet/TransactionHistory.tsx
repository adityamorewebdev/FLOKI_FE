import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles, WALLET_TOKENS } from './styles';

type Props = {
  title?: string;
  overline?: string;
  emptyMessage?: string;
  isEmpty?: boolean;
  children?: React.ReactNode;
};

const TransactionHistory: React.FC<Props> = ({
  title = 'Transaction History',
  overline = 'Ancient Records',
  emptyMessage = 'No transactions available at this time',
  isEmpty = true,
  children,
}) => {
  return (
    <View>
      <View style={styles.historyHeader}>
        <Text style={styles.historyTitle}>{title}</Text>
        <Text style={styles.historyOverline}>{overline}</Text>
      </View>

      {isEmpty ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconHalo}>
            <MaterialCommunityIcons
              name="file-document-outline"
              size={56}
              color={WALLET_TOKENS.gold}
              style={{ opacity: 0.45 }}
            />
          </View>
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        </View>
      ) : (
        children
      )}
    </View>
  );
};

export default TransactionHistory;
