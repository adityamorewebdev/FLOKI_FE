import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ScreenBackground from '../../components/common/ScreenBackground';
import TotalEarningsCard from '../../components/wallet/TotalEarningsCard';
import WithdrawButton from '../../components/wallet/WithdrawButton';
import DragonHoardBanner from '../../components/wallet/DragonHoardBanner';
import StatusTabs, { TxStatus } from '../../components/wallet/StatusTabs';
import TransactionHistory from '../../components/wallet/TransactionHistory';
import { styles, WALLET_TOKENS } from '../../components/wallet/styles';
import { WalletStyles } from './WalletStyles';
import { palette } from '../../theme';
import {
  fetchWalletBalance,
  fetchPendingWithdrawals,
  fetchTransactionHistory,
  withdrawMining,
  type WithdrawalRecord,
  type TransactionRecord,
} from '../../services/miningService';

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const formatBalance = (balance: number): string => {
  if (!Number.isFinite(balance) || balance <= 0) return '0.0000000000';
  return balance.toFixed(10);
};

const formatDate = (iso: string | null): string => {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/* ------------------------------------------------------------------ */
/*  Pending withdrawal item                                            */
/* ------------------------------------------------------------------ */

const PendingItem: React.FC<{ item: WithdrawalRecord }> = ({ item }) => (
  <View style={styles.pendingItem}>
    <View style={styles.pendingItemIconWrap}>
      <MaterialCommunityIcons
        name="bank-transfer-out"
        size={22}
        color={WALLET_TOKENS.gold}
      />
    </View>
    <View style={styles.pendingItemContent}>
      <Text style={styles.pendingItemAmount}>{formatBalance(item.amount)}</Text>
      <Text style={styles.pendingItemTicker}>FLOKI</Text>
      <Text style={styles.pendingItemDate}>{formatDate(item.withdrawalDate || item.createdAt)}</Text>
    </View>
    <View style={styles.pendingBadge}>
      <Text style={styles.pendingBadgeText}>Pending</Text>
    </View>
  </View>
);

const TransactionItem: React.FC<{ item: TransactionRecord }> = ({ item }) => {
  const isWithdrawal = item.type === 'withdrawal' || item.reward < 0;
  const icon = item.type === 'mining' ? 'pickaxe' : 
               item.type === 'daily_reward' ? 'gift' :
               item.type === 'bonus' ? 'star' :
               item.type === 'referral' ? 'account-group' : 'bank-transfer-out';
  
  const label = item.type === 'mining' ? 'Mining Reward' :
                item.type === 'daily_reward' ? 'Daily Bounty' :
                item.type === 'bonus' ? 'Bonus Gold' :
                item.type === 'referral' ? 'Referral Reward' : 'Withdrawal';

  return (
    <View style={styles.pendingItem}>
      <View style={[styles.pendingItemIconWrap, isWithdrawal && { backgroundColor: 'rgba(255,107,107,0.1)' }]}>
        <MaterialCommunityIcons
          name={icon as any}
          size={22}
          color={isWithdrawal ? palette.errorRed : WALLET_TOKENS.gold}
        />
      </View>
      <View style={styles.pendingItemContent}>
        <Text style={[styles.pendingItemAmount, isWithdrawal && { color: palette.errorRed }]}>
          {isWithdrawal ? '' : '+'}{formatBalance(item.reward)}
        </Text>
        <Text style={styles.pendingItemTicker}>FLOKI</Text>
        <Text style={styles.pendingItemDate}>{formatDate(item.createdDate)}</Text>
      </View>
      <View style={styles.pendingBadge}>
        <Text style={styles.pendingBadgeText}>{label}</Text>
      </View>
    </View>
  );
};

/* ------------------------------------------------------------------ */
/*  Confirm withdraw modal                                             */
/* ------------------------------------------------------------------ */

type ConfirmModalProps = {
  visible: boolean;
  balance: string;
  busy: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmWithdrawModal: React.FC<ConfirmModalProps> = ({
  visible,
  balance,
  busy,
  onConfirm,
  onCancel,
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="slide"
    onRequestClose={onCancel}
    statusBarTranslucent
  >
    <View style={styles.modalOverlay}>
      <View style={styles.modalSheet}>
        <View style={styles.modalHandle} />

        <Text style={styles.modalTitle}>Confirm Withdrawal</Text>
        <Text style={styles.modalSubtitle}>
          Your claimed FLOKI will be submitted for processing.{'\n'}
          Once submitted, it cannot be reversed.
        </Text>

        <View style={styles.modalAmountRow}>
          <Text style={styles.modalAmountText}>{balance}</Text>
          <Text style={styles.modalAmountTicker}>FLOKI</Text>
        </View>

        <View style={styles.modalBtnRow}>
          <Pressable
            style={styles.modalBtnCancel}
            onPress={onCancel}
            disabled={busy}
            accessibilityRole="button"
            accessibilityLabel="Cancel withdrawal"
          >
            <Text style={styles.modalBtnCancelText}>Cancel</Text>
          </Pressable>

          <Pressable
            style={styles.modalBtnConfirm}
            onPress={onConfirm}
            disabled={busy}
            accessibilityRole="button"
            accessibilityLabel="Confirm withdrawal"
          >
            {busy ? (
              <ActivityIndicator size="small" color={palette.warningInk} />
            ) : (
              <Text style={styles.modalBtnConfirmText}>Withdraw</Text>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  </Modal>
);

/* ------------------------------------------------------------------ */
/*  Wallet Screen                                                      */
/* ------------------------------------------------------------------ */

const WalletScreen: React.FC = () => {
  const [tab, setTab] = useState<TxStatus>('paid');
  const [totalBalance, setTotalBalance] = useState<number>(0);
  const [pendingWithdrawals, setPendingWithdrawals] = useState<WithdrawalRecord[]>([]);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [withdrawBusy, setWithdrawBusy] = useState(false);
  const [showModal, setShowModal] = useState(false);

  /* ---- data loaders ---- */

  const loadBalance = useCallback(async () => {
    try {
      const balance = await fetchWalletBalance();
      setTotalBalance(balance);
    } catch (err: any) {
      console.warn('[Wallet] balance load failed:', err?.message);
    }
  }, []);

  const loadPendingWithdrawals = useCallback(async () => {
    try {
      const list = await fetchPendingWithdrawals();
      setPendingWithdrawals(list);
    } catch (err: any) {
      console.warn('[Wallet] pending withdrawals load failed:', err?.message);
    }
  }, []);

  const loadTransactions = useCallback(async () => {
    try {
      const list = await fetchTransactionHistory();
      setTransactions(list);
    } catch (err: any) {
      console.warn('[Wallet] transaction history load failed:', err?.message);
    }
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    await Promise.all([loadBalance(), loadPendingWithdrawals(), loadTransactions()]);
    setLoading(false);
  }, [loadBalance, loadPendingWithdrawals, loadTransactions]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  /* ---- withdraw action ---- */

  const handleWithdrawConfirm = useCallback(async () => {
    try {
      setWithdrawBusy(true);
      await withdrawMining();
      setShowModal(false);
      // Refresh wallet data
      await Promise.all([loadBalance(), loadPendingWithdrawals(), loadTransactions()]);
      // Switch to pending tab so user sees their pending withdrawal
      setTab('pending');
    } catch (err: any) {
      setShowModal(false);
      Alert.alert('Withdrawal Failed', err?.message || 'Could not submit withdrawal. Please try again.');
    } finally {
      setWithdrawBusy(false);
    }
  }, [loadBalance, loadPendingWithdrawals]);

  /* ---- derived ---- */
  const hasClaimedBalance = totalBalance > 0;
  const displayBalance = formatBalance(totalBalance);

  return (
    <ScreenBackground variant="wallet">
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={palette.shadow} />

        <ScrollView
          style={WalletStyles.scroll}
          contentContainerStyle={WalletStyles.scrollContent}
          showsVerticalScrollIndicator={false}>

          {/* Total earnings — sourced from rewards with status='claimed' */}
          <View style={WalletStyles.section}>
            <TotalEarningsCard
              amount={loading ? '—' : displayBalance}
              onPress={() => { }}
            />
          </View>

          {/* Withdraw button */}
          <View style={WalletStyles.sectionTight}>
            <WithdrawButton
              disabled={!hasClaimedBalance || loading}
              onPress={() => setShowModal(true)}
            />
          </View>

          {/* Dragon hoard promo banner */}
          <View style={WalletStyles.section}>
            <DragonHoardBanner />
          </View>

          {/* Paid / Pending tabs */}
          <View style={WalletStyles.sectionTight}>
            <StatusTabs value={tab} onChange={setTab} />
          </View>

          {/* Tab content */}
          <View style={WalletStyles.section}>
            {tab === 'paid' ? (
              <TransactionHistory
                title="Transaction History"
                overline="Withdrawal Records"
                emptyMessage="No completed transactions yet."
                isEmpty={transactions.length === 0}
              >
                {transactions.map(item => (
                  <TransactionItem key={item._id} item={item} />
                ))}
              </TransactionHistory>
            ) : (
              <TransactionHistory
                title="Pending Withdrawals"
                overline="Awaiting Processing"
                emptyMessage="No pending withdrawals yet. Hit Withdraw to initiate one."
                isEmpty={pendingWithdrawals.length === 0}
              >
                {pendingWithdrawals.map(item => (
                  <PendingItem key={String(item.withdrawalId)} item={item} />
                ))}
              </TransactionHistory>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Confirm withdraw bottom-sheet modal */}
      <ConfirmWithdrawModal
        visible={showModal}
        balance={displayBalance}
        busy={withdrawBusy}
        onConfirm={handleWithdrawConfirm}
        onCancel={() => setShowModal(false)}
      />
    </ScreenBackground>
  );
};

export default WalletScreen;
