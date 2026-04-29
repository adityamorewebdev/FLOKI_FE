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
import AdMobBanner from '../../components/common/AdMobBanner';
import LoadingScreen from '../../components/common/LoadingScreen';

import StatusTabs, { TxStatus } from '../../components/wallet/StatusTabs';
import TransactionHistory from '../../components/wallet/TransactionHistory';
import { styles, WALLET_TOKENS } from '../../components/wallet/styles';
import { WalletStyles } from './WalletStyles';
import { palette } from '../../theme';
import { useInterstitialAd } from '../../hooks/useInterstitialAd';

import {
  fetchWalletBalance,
  fetchPendingWithdrawals,
  fetchPaidWithdrawals,
  fetchTransactionPage,
  withdrawMining,
  type WithdrawalRecord,
  type TransactionRecord,
} from '../../services/miningService';

type WalletCache = {
  totalBalance: number;
  pendingWithdrawals: WithdrawalRecord[];
  paidWithdrawals: WithdrawalRecord[];
};

let walletCache: WalletCache | null = null;

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const formatBalance = (balance: number): string => {
  const abs = Math.abs(balance);
  if (!Number.isFinite(abs) || abs === 0) return '0.0000000';
  return abs.toFixed(8);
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

const WithdrawalItem: React.FC<{ item: WithdrawalRecord; badgeLabel: string }> = ({
  item,
  badgeLabel,
}) => (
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
      <Text style={styles.pendingBadgeText}>{badgeLabel}</Text>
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
          {isWithdrawal ? '-' : '+'}{formatBalance(item.reward)}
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
  const [totalBalance, setTotalBalance] = useState<number>(walletCache?.totalBalance || 0);
  const [pendingWithdrawals, setPendingWithdrawals] = useState<WithdrawalRecord[]>(
    walletCache?.pendingWithdrawals || [],
  );
  const [paidWithdrawals, setPaidWithdrawals] = useState<WithdrawalRecord[]>(
    walletCache?.paidWithdrawals || [],
  );
  const [recentTransactions, setRecentTransactions] = useState<TransactionRecord[]>([]);
  const [recentLoading, setRecentLoading] = useState(false);
  const [recentError, setRecentError] = useState<string | null>(null);
  const [loading, setLoading] = useState(!walletCache);
  const [withdrawBusy, setWithdrawBusy] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showRecentModal, setShowRecentModal] = useState(false);

  /* ---- data loaders ---- */

  const loadBalance = useCallback(async () => {
    try {
      const balance = await fetchWalletBalance();
      setTotalBalance(balance);
    } catch {
      // Balance fetch failed — preserve last-known value; UI falls back gracefully.
    }
  }, []);

  const loadPendingWithdrawals = useCallback(async () => {
    try {
      const list = await fetchPendingWithdrawals();
      setPendingWithdrawals(list);
    } catch {
      // Pending list fetch failed — empty/previous list remains displayed.
    }
  }, []);

  const loadPaidWithdrawals = useCallback(async () => {
    try {
      const list = await fetchPaidWithdrawals();
      setPaidWithdrawals(list);
    } catch {
      // Paid list fetch failed — empty/previous list remains displayed.
    }
  }, []);

  const loadAll = useCallback(async (silent = false) => {
    if (!silent) {
      setLoading(true);
    }
    await Promise.all([loadBalance(), loadPendingWithdrawals(), loadPaidWithdrawals()]);
    if (!silent) {
      setLoading(false);
    }
  }, [loadBalance, loadPendingWithdrawals, loadPaidWithdrawals]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  useEffect(() => {
    walletCache = {
      totalBalance,
      pendingWithdrawals,
      paidWithdrawals,
    };
  }, [paidWithdrawals, pendingWithdrawals, totalBalance]);

  /* ---- recent transactions modal ---- */

  const openRecentModal = useCallback(async () => {
    setShowRecentModal(true);
    setRecentLoading(true);
    setRecentError(null);
    try {
      const page = await fetchTransactionPage(1, 5);
      setRecentTransactions(page.transactions);
    } catch (err: any) {
      setRecentError(err?.message || 'Could not load recent transactions.');
    } finally {
      setRecentLoading(false);
    }
  }, []);

  const { showAd } = useInterstitialAd();

  /* ---- withdraw action ---- */

  const handleWithdrawConfirm = useCallback(async () => {
    try {
      setWithdrawBusy(true);
      await withdrawMining();
      setShowModal(false);
      
      // Trigger Interstitial Ad
      showAd();

      // Refresh wallet data
      await Promise.all([loadBalance(), loadPendingWithdrawals(), loadPaidWithdrawals()]);
      // Switch to pending tab so user sees their pending withdrawal
      setTab('pending');
    } catch (err: any) {
      setShowModal(false);
      Alert.alert('Withdrawal Failed', err?.message || 'Could not submit withdrawal. Please try again.');
    } finally {
      setWithdrawBusy(false);
    }
  }, [loadBalance, loadPendingWithdrawals, loadPaidWithdrawals, showAd]);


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
              onInfoPress={openRecentModal}
            />
          </View>

          {/* Withdraw button */}
          <View style={WalletStyles.sectionTight}>
            <WithdrawButton
              disabled={!hasClaimedBalance || loading}
              onPress={() => setShowModal(true)}
            />
          </View>

          {/* AdMob Banner */}
          <View style={WalletStyles.section}>
            <AdMobBanner />
          </View>


          {/* Paid / Pending tabs */}
          <View style={WalletStyles.sectionTight}>
            <StatusTabs value={tab} onChange={setTab} />
          </View>

          {/* Tab content */}
          <View style={WalletStyles.section}>
            {tab === 'paid' ? (
              <TransactionHistory
                title="Paid Withdrawals"
                overline="Completed Records"
                emptyMessage="No completed withdrawals yet."
                isEmpty={paidWithdrawals.length === 0}
              >
                {paidWithdrawals.map(item => (
                  <WithdrawalItem
                    key={String(item.withdrawalId)}
                    item={item}
                    badgeLabel="Paid"
                  />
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
                  <WithdrawalItem
                    key={String(item.withdrawalId)}
                    item={item}
                    badgeLabel="Pending"
                  />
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

      {/* Recent transactions modal (opened via 'i' icon on balance card) */}
      <Modal
        visible={showRecentModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowRecentModal(false)}
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <View style={styles.recentModalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.recentModalTitle}>Recent Transactions</Text>
            <Text style={styles.recentModalSubtitle}>
              Last 5 entries across your total earnings.
            </Text>

            {recentLoading ? (
              <ActivityIndicator
                color={WALLET_TOKENS.gold}
                style={{ marginVertical: 24 }}
              />
            ) : recentError ? (
              <Text style={styles.emptyText}>{recentError}</Text>
            ) : recentTransactions.length === 0 ? (
              <View style={styles.emptyState}>
                <View style={styles.emptyIconHalo}>
                  <MaterialCommunityIcons
                    name="file-document-outline"
                    size={48}
                    color={WALLET_TOKENS.gold}
                    style={{ opacity: 0.45 }}
                  />
                </View>
                <Text style={styles.emptyText}>No transactions yet.</Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                {recentTransactions.map(item => (
                  <TransactionItem key={item._id} item={item} />
                ))}
              </ScrollView>
            )}

            <Pressable
              style={styles.recentCloseBtn}
              onPress={() => setShowRecentModal(false)}
              accessibilityRole="button"
              accessibilityLabel="Close recent transactions"
            >
              <Text style={styles.recentCloseBtnText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <LoadingScreen
        visible={loading || withdrawBusy}
        overlay
        message={withdrawBusy ? 'Submitting withdrawal…' : 'Loading wallet…'}
      />
    </ScreenBackground>
  );
};

export default WalletScreen;
