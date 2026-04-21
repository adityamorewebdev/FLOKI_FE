import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import {
  fetchTransactionPage,
  type TransactionRecord,
} from '../../../services/miningService';

type Props = {
  onClose: () => void;
};

const PAGE_SIZE = 10;

const typeMeta: Record<TransactionRecord['type'], { label: string; icon: string }> = {
  mining: { label: 'Mining Reward', icon: 'pickaxe' },
  daily_reward: { label: 'Daily Bounty', icon: 'gift-outline' },
  bonus: { label: 'Bonus', icon: 'star-outline' },
  referral: { label: 'Referral Reward', icon: 'account-group-outline' },
  withdrawal: { label: 'Withdrawal', icon: 'bank-transfer-out' },
};

const formatAmount = (value: number): string => {
  const abs = Math.abs(value);
  return abs.toFixed(10);
};

const formatDate = (iso: string): string => {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
};

const TransactionRow: React.FC<{ item: TransactionRecord }> = ({ item }) => {
  const meta = typeMeta[item.type] || typeMeta.mining;
  const isNegative = item.type === 'withdrawal' || item.reward < 0;
  return (
    <View style={styles.txRow}>
      <View style={styles.txIcon}>
        <MaterialCommunityIcons
          name={meta.icon}
          size={18}
          color={premiumColors.goldLight}
        />
      </View>
      <View style={styles.txBody}>
        <Text style={styles.txTitle} numberOfLines={1}>{meta.label}</Text>
        <Text style={styles.txSub} numberOfLines={1}>
          {formatDate(item.createdDate)}
        </Text>
      </View>
      <Text style={[styles.txAmount, isNegative && styles.txAmountNeg]}>
        {isNegative ? '-' : '+'}
        {formatAmount(item.reward)}
      </Text>
    </View>
  );
};

const TransactionHistoryMenuContent: React.FC<Props> = ({ onClose }) => {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [items, setItems] = useState<TransactionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (nextPage: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchTransactionPage(nextPage, PAGE_SIZE);
      setItems(result.transactions);
      setPage(result.page);
      setTotalPages(result.totalPages);
      setTotal(result.total);
    } catch (err: any) {
      setError(err?.message || 'Could not load transactions.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(1);
  }, [load]);

  const canPrev = page > 1 && !loading;
  const canNext = page < totalPages && !loading;

  return (
    <>
      <MenuInfoHeader
        title="Transactions"
        subtitle={total > 0
          ? `Showing page ${page} of ${totalPages} · ${total} records`
          : 'Your lifetime activity will appear here.'}
        onClose={onClose}
      />

      {loading ? (
        <ActivityIndicator
          color={premiumColors.goldLight}
          style={{ marginVertical: 32 }}
        />
      ) : error ? (
        <Text style={styles.emptyInline}>{error}</Text>
      ) : items.length === 0 ? (
        <Text style={styles.emptyInline}>
          No transactions recorded yet.
        </Text>
      ) : (
        <View style={{ marginTop: 8 }}>
          {items.map((item) => (
            <TransactionRow key={item._id} item={item} />
          ))}
        </View>
      )}

      {totalPages > 1 && (
        <View style={styles.pagerBar}>
          <Pressable
            style={[styles.pagerBtn, !canPrev && styles.pagerBtnDisabled]}
            onPress={() => canPrev && load(page - 1)}
            disabled={!canPrev}
            accessibilityRole="button"
            accessibilityLabel="Previous page"
          >
            <Text style={styles.pagerBtnText}>Prev</Text>
          </Pressable>

          <Text style={styles.pagerLabel}>
            Page {page} / {totalPages}
          </Text>

          <Pressable
            style={[styles.pagerBtn, !canNext && styles.pagerBtnDisabled]}
            onPress={() => canNext && load(page + 1)}
            disabled={!canNext}
            accessibilityRole="button"
            accessibilityLabel="Next page"
          >
            <Text style={styles.pagerBtnText}>Next</Text>
          </Pressable>
        </View>
      )}
    </>
  );
};

export default TransactionHistoryMenuContent;
