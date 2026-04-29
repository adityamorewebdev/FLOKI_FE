import auth from '@react-native-firebase/auth';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors, premiumColors } from '../../../theme';
import { validateEmail } from '../../../utils/validators';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';
import {
  fetchMyReports,
  fetchReportDetails,
  submitReport,
  type ReportDetails,
  type ReportListItem,
} from '../../../services/reportService';

type Props = {
  onClose?: () => void;
  embedded?: boolean;
};

type ReportTab = 'issue' | 'history';

type TouchedState = {
  description: boolean;
};

const validateDescription = (description: string): string | undefined => {
  if (!description.trim()) {
    return 'Description is required';
  }
  return undefined;
};

const formatDate = (value: string | null) => {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const getStatusLabel = (status: ReportListItem['status'] | ReportDetails['status']) =>
  status === 'resolved' ? 'Resolved' : 'Pending';

const ReportMenuContent: React.FC<Props> = ({ onClose, embedded = false }) => {
  const currentEmail = auth().currentUser?.email?.toLowerCase().trim() || '';
  const [activeTab, setActiveTab] = useState<ReportTab>('issue');
  const [description, setDescription] = useState('');
  const [touched, setTouched] = useState<TouchedState>({
    description: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [reports, setReports] = useState<ReportListItem[]>([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportsError, setReportsError] = useState<string | null>(null);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState<ReportDetails | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const descriptionError = touched.description
    ? validateDescription(description)
    : undefined;
  const emailError = currentEmail ? validateEmail(currentEmail) : 'Email is required';

  const reportCards = useMemo(
    () =>
      reports.map(report => ({
        ...report,
        preview:
          report.description.length > 96
            ? `${report.description.slice(0, 96).trim()}...`
            : report.description,
      })),
    [reports],
  );

  const loadReports = async () => {
    try {
      setReportsLoading(true);
      setReportsError(null);
      const nextReports = await fetchMyReports();
      setReports(nextReports);
    } catch (error: any) {
      setReportsError(error?.message || 'Could not load your reports.');
    } finally {
      setReportsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'history') {
      loadReports();
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === 'issue') {
      setReportsError(null);
    }
  }, [activeTab]);

  useEffect(() => {
    const loadDetails = async () => {
      if (!selectedReportId) {
        setSelectedReport(null);
        setDetailError(null);
        return;
      }

      try {
        setDetailLoading(true);
        setDetailError(null);
        const report = await fetchReportDetails(selectedReportId);
        setSelectedReport(report);
      } catch (error: any) {
        setDetailError(error?.message || 'Could not load report details.');
      } finally {
        setDetailLoading(false);
      }
    };

    loadDetails();
  }, [selectedReportId]);

  const handleSubmit = async () => {
    if (submitting) {
      return;
    }

    setTouched({ description: true });
    setSubmitError(null);
    setSubmitMessage(null);

    const nextDescriptionError = validateDescription(description);
    if (emailError || nextDescriptionError) {
      setSubmitError(emailError || nextDescriptionError || 'Please review the form.');
      return;
    }

    try {
      setSubmitting(true);
      await submitReport(description);
      setDescription('');
      setTouched({ description: false });
      setSubmitMessage('Report submitted successfully.');
      await loadReports();
      setActiveTab('history');
    } catch (error: any) {
      setSubmitError(error?.message || 'Could not submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  const closeDetailModal = () => {
    setSelectedReportId(null);
    setSelectedReport(null);
    setDetailError(null);
  };

  return (
    <>
      {!embedded ? (
        <MenuInfoHeader
          title="Report Center"
          subtitle="We're here to help solve any issues you encounter."
          onClose={onClose || (() => {})}
        />
      ) : (
        <View style={styles.embeddedReportHeader}>
          <Text style={styles.embeddedReportTitle}>Report Your Ban</Text>
          <Text style={styles.embeddedReportSubtitle}>
            Submit a report and track its review status from this screen.
          </Text>
        </View>
      )}

      <View style={styles.reportTabs}>
        <Pressable
          style={[
            styles.reportTab,
            activeTab === 'issue' && styles.reportTabActive,
          ]}
          onPress={() => setActiveTab('issue')}
        >
          <MaterialCommunityIcons
            name="note-text-outline"
            size={20}
            color={
              activeTab === 'issue'
                ? premiumColors.goldInk
                : premiumColors.goldLight
            }
          />
          <Text
            style={[
              styles.reportTabText,
              activeTab === 'issue' && styles.reportTabTextActive,
            ]}
          >
            Report
          </Text>
        </Pressable>
        <Pressable
          style={[
            styles.reportTab,
            activeTab === 'history' && styles.reportTabActive,
          ]}
          onPress={() => setActiveTab('history')}
        >
          <MaterialCommunityIcons
            name="clipboard-text-outline"
            size={20}
            color={
              activeTab === 'history'
                ? premiumColors.goldInk
                : premiumColors.goldLight
            }
          />
          <Text
            style={[
              styles.reportTabText,
              activeTab === 'history' && styles.reportTabTextActive,
            ]}
          >
            MyReports
          </Text>
        </Pressable>
      </View>

      {activeTab === 'issue' ? (
        <>
          <MenuInfoHero icon="flag-outline" />

          <View style={styles.form}>
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Email</Text>
              <TextInput
                value={currentEmail}
                editable={false}
                placeholder="email"
                placeholderTextColor={premiumColors.textMuted}
                style={[styles.input, styles.inputReadonly]}
              />
              {!!emailError && <Text style={styles.errorText}>{emailError}</Text>}
            </View>

            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Description</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                onBlur={() => setTouched(prev => ({ ...prev, description: true }))}
                placeholder="describe the issue"
                placeholderTextColor={premiumColors.textMuted}
                multiline
                numberOfLines={5}
                style={[
                  styles.input,
                  styles.textArea,
                  descriptionError && styles.inputError,
                ]}
              />
              {!!descriptionError && (
                <Text style={styles.errorText}>{descriptionError}</Text>
              )}
            </View>
          </View>

          {submitError ? (
            <Text style={[styles.formMessage, styles.formMessageError]}>
              {submitError}
            </Text>
          ) : null}

          {submitMessage ? (
            <Text style={[styles.formMessage, styles.formMessageSuccess]}>
              {submitMessage}
            </Text>
          ) : null}

          <MenuInfoCTA
            label={submitting ? 'Submitting...' : 'Submit'}
            onPress={handleSubmit}
            disabled={submitting}
          />
        </>
      ) : (
        <>
          <View style={styles.reportHistoryHero}>
            <View style={styles.reportHistoryIconWrap}>
              <MaterialCommunityIcons
                name="chart-box-outline"
                size={34}
                color={colors.text.onGold}
              />
            </View>
            <Text style={styles.reportHistoryTitle}>Your Report History</Text>
            <Text style={styles.reportHistorySubtitle}>
              Track the status of all your submitted reports.
            </Text>
          </View>

          {reportsLoading ? (
            <ActivityIndicator
              size="large"
              color={premiumColors.goldLight}
              style={styles.reportLoading}
            />
          ) : reportsError ? (
            <Text style={styles.emptyInline}>{reportsError}</Text>
          ) : reportCards.length === 0 ? (
            <Text style={styles.emptyInline}>No reports submitted yet.</Text>
          ) : (
            <View style={styles.reportHistoryList}>
              {reportCards.map(report => (
                <View key={report.id} style={styles.reportCard}>
                  <View style={styles.reportCardTopRow}>
                    <View style={styles.reportNumberBadge}>
                      <Text style={styles.reportNumberBadgeText}>
                        #{report.sequenceNumber}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.reportStatusBadge,
                        report.status === 'resolved' && styles.reportStatusBadgeResolved,
                      ]}
                    >
                      <Text
                        style={[
                          styles.reportStatusBadgeText,
                          report.status === 'resolved' &&
                            styles.reportStatusBadgeTextResolved,
                        ]}
                      >
                        {getStatusLabel(report.status)}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.reportCardDescription}>{report.preview}</Text>

                  <View style={styles.reportCardMetaRow}>
                    <MaterialCommunityIcons
                      name="calendar-month-outline"
                      size={18}
                      color={premiumColors.textMuted}
                    />
                    <Text style={styles.reportCardMetaText}>
                      {formatDate(report.createdAt)}
                    </Text>
                  </View>

                  <Pressable
                    style={styles.reportDetailsLink}
                    onPress={() => setSelectedReportId(report.id)}
                  >
                    <Text style={styles.reportDetailsLinkText}>
                      Tap to view details
                    </Text>
                    <MaterialCommunityIcons
                      name="arrow-right"
                      size={18}
                      color={premiumColors.goldLight}
                    />
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </>
      )}

      <Modal
        visible={!!selectedReportId}
        transparent
        animationType="fade"
        onRequestClose={closeDetailModal}
        statusBarTranslucent
      >
        <View style={styles.reportDetailBackdrop}>
          <View style={styles.reportDetailCard}>
            <View style={styles.reportDetailHeader}>
              <View style={styles.reportDetailTitleRow}>
                <MaterialCommunityIcons
                  name="clipboard-text-outline"
                  size={28}
                  color={premiumColors.goldLight}
                />
                <Text style={styles.reportDetailTitle}>Issue Details</Text>
              </View>
              <Pressable style={styles.reportDetailCloseBtn} onPress={closeDetailModal}>
                <Text style={styles.reportDetailCloseTxt}>×</Text>
              </Pressable>
            </View>

            {detailLoading ? (
              <ActivityIndicator
                size="large"
                color={premiumColors.goldDeep}
                style={styles.reportLoading}
              />
            ) : detailError ? (
              <Text style={styles.emptyInline}>{detailError}</Text>
            ) : selectedReport ? (
              <ScrollView style={styles.reportDetailScroll}>
                <View style={styles.reportDetailBody}>
                  <Text style={styles.reportDetailLabel}>Status</Text>
                  <View
                    style={[
                      styles.reportStatusBadge,
                      styles.reportDetailStatusBadge,
                      selectedReport.status === 'resolved' &&
                        styles.reportStatusBadgeResolved,
                    ]}
                  >
                    <Text
                      style={[
                        styles.reportStatusBadgeText,
                        selectedReport.status === 'resolved' &&
                          styles.reportStatusBadgeTextResolved,
                      ]}
                    >
                      {getStatusLabel(selectedReport.status)}
                    </Text>
                  </View>

                  <View style={styles.reportDetailMetaBlock}>
                    <Text style={styles.reportDetailMetaLabel}>Submitted Date</Text>
                    <Text style={styles.reportDetailMetaValue}>
                      {formatDate(selectedReport.createdAt)}
                    </Text>
                  </View>

                  <View style={styles.reportDetailMetaBlock}>
                    <Text style={styles.reportDetailMetaLabel}>Issue Description</Text>
                    <View style={styles.reportDescriptionBox}>
                      <Text style={styles.reportDescriptionBoxText}>
                        {selectedReport.description}
                      </Text>
                    </View>
                  </View>

                  {selectedReport.status === 'resolved' ? (
                    <View style={styles.reportDetailMetaBlock}>
                      <Text style={styles.reportDetailMetaLabel}>Resolution Message</Text>
                      <View style={styles.reportDescriptionBox}>
                        <Text style={styles.reportDescriptionBoxText}>
                          {selectedReport.resolutionMessage || 'Resolution update pending.'}
                        </Text>
                      </View>
                    </View>
                  ) : null}
                </View>
              </ScrollView>
            ) : null}
          </View>
        </View>
      </Modal>
    </>
  );
};

export default ReportMenuContent;
