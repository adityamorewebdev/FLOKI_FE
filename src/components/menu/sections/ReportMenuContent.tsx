import auth from '@react-native-firebase/auth';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  launchImageLibrary,
  type Asset as ImageAsset,
} from 'react-native-image-picker';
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
  type ReportImage,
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
  const [selectedImages, setSelectedImages] = useState<ImageAsset[]>([]);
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
      await submitReport(
        description,
        selectedImages
          .filter(image => Boolean(image.uri))
          .map(image => ({
            uri: image.uri!,
            type: image.type,
            fileName: image.fileName,
          })),
      );
      setDescription('');
      setSelectedImages([]);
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

  const handlePickImages = async () => {
    if (submitting) {
      return;
    }

    try {
      const remainingSlots = Math.max(0, 3 - selectedImages.length);
      if (remainingSlots === 0) {
        setSubmitError('You can attach up to 3 images per report.');
        return;
      }

      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: remainingSlots,
        includeBase64: false,
        quality: 0.8,
      });

      if (result.didCancel) {
        return;
      }

      if (result.errorMessage) {
        setSubmitError(result.errorMessage);
        return;
      }

      const nextAssets = (result.assets || []).filter(asset => Boolean(asset.uri));
      if (nextAssets.length === 0) {
        return;
      }

      setSubmitError(null);
      setSelectedImages(prev => [...prev, ...nextAssets].slice(0, 3));
    } catch (error: any) {
      setSubmitError(error?.message || 'Could not select images.');
    }
  };

  const handleRemoveImage = (targetUri?: string) => {
    if (!targetUri) {
      return;
    }
    setSelectedImages(prev => prev.filter(image => image.uri !== targetUri));
  };

  const renderReportImages = (images: ReportImage[]) => {
    if (!images.length) {
      return null;
    }

    return (
      <View style={styles.reportDetailMetaBlock}>
        <Text style={styles.reportDetailMetaLabel}>Attachments</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.reportImageRow}
        >
          {images.map((image) => (
            <Image
              key={image.publicId}
              source={{ uri: image.secureUrl }}
              style={styles.reportImagePreview}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
      </View>
    );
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

            <View style={styles.field}>
              <View style={styles.reportAttachmentsHeader}>
                <Text style={styles.fieldLabel}>Attachments</Text>
                <Text style={styles.reportAttachmentsCount}>
                  {selectedImages.length}/3
                </Text>
              </View>

              <Pressable
                style={styles.reportAttachButton}
                onPress={handlePickImages}
                disabled={submitting || selectedImages.length >= 3}
              >
                <MaterialCommunityIcons
                  name="image-plus"
                  size={20}
                  color={premiumColors.goldLight}
                />
                <Text style={styles.reportAttachButtonText}>Add Images</Text>
              </Pressable>

              {selectedImages.length > 0 ? (
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.reportImageRow}
                >
                  {selectedImages.map((image, index) => (
                    <View key={`${image.uri}-${index}`} style={styles.reportImageCard}>
                      <Image
                        source={{ uri: image.uri }}
                        style={styles.reportImagePreview}
                        resizeMode="cover"
                      />
                      <Pressable
                        style={styles.reportImageRemoveBtn}
                        onPress={() => handleRemoveImage(image.uri)}
                      >
                        <Text style={styles.reportImageRemoveTxt}>×</Text>
                      </Pressable>
                    </View>
                  ))}
                </ScrollView>
              ) : (
                <Text style={styles.reportAttachmentHint}>
                  Add up to 3 screenshots or photos to help explain the issue.
                </Text>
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

                  {report.images?.length ? (
                    <Text style={styles.reportAttachmentMeta}>
                      {report.images.length} attachment{report.images.length === 1 ? '' : 's'}
                    </Text>
                  ) : null}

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

                  {renderReportImages(selectedReport.images || [])}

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
