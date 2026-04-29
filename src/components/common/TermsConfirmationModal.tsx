import React from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppSettings } from '../../types/authTypes';
import {
  fontSize,
  fontWeight,
  letterSpacing,
  premiumColors,
  radii,
  spacing,
} from '../../theme';

type Props = {
  visible: boolean;
  terms: AppSettings['terms'] | null;
  about: AppSettings['about'] | null;
  busy?: boolean;
  onConfirm: () => void;
};

const TermsConfirmationModal: React.FC<Props> = ({
  visible,
  terms,
  about,
  busy = false,
  onConfirm,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {}}
      statusBarTranslucent
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.overline}>CONFIRM TO CONTINUE</Text>
          <Text style={styles.title}>{terms?.title || 'Terms & Conditions'}</Text>
          <Text style={styles.subtitle}>
            {terms?.subtitle || 'Please review the current rules before entering the app.'}
          </Text>

          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {(terms?.items || []).map((item, index) => (
              <View key={`${item.title}-${index}`} style={styles.itemCard}>
                <View style={styles.iconWrap}>
                  <MaterialCommunityIcons
                    name={(item.icon || 'file-document-outline') as any}
                    size={18}
                    color={premiumColors.goldLight}
                  />
                </View>
                <View style={styles.copy}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemBody}>{item.body}</Text>
                </View>
              </View>
            ))}

            {about?.items?.length ? (
              <View style={styles.sectionWrap}>
                <Text style={styles.sectionTitle}>{about.title}</Text>
                {about.subtitle ? (
                  <Text style={styles.sectionSubtitle}>{about.subtitle}</Text>
                ) : null}
                {about.items.map((item, index) => (
                  <View key={`${item.title}-${index}`} style={styles.itemCard}>
                    <View style={styles.iconWrap}>
                      <MaterialCommunityIcons
                        name={(item.icon || 'information-outline') as any}
                        size={18}
                        color={premiumColors.goldLight}
                      />
                    </View>
                    <View style={styles.copy}>
                      <Text style={styles.itemTitle}>{item.title}</Text>
                      <Text style={styles.itemBody}>{item.body}</Text>
                    </View>
                  </View>
                ))}
              </View>
            ) : null}
          </ScrollView>

          <Pressable
            style={[styles.confirmButton, busy && styles.confirmButtonDisabled]}
            onPress={onConfirm}
            disabled={busy}
            accessibilityRole="button"
            accessibilityLabel="Confirm terms and continue"
          >
            {busy ? (
              <ActivityIndicator color={premiumColors.goldInk} />
            ) : (
              <Text style={styles.confirmButtonText}>CONFIRM & CONTINUE</Text>
            )}
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(4, 10, 24, 0.82)',
    justifyContent: 'center',
    padding: spacing.xl3,
  },
  card: {
    maxHeight: '84%',
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: premiumColors.panel,
    padding: spacing.xl3,
  },
  overline: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.wide,
    color: premiumColors.goldLight,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: fontSize.xl3,
    fontWeight: fontWeight.extrabold,
    color: premiumColors.text,
  },
  subtitle: {
    marginTop: spacing.sm,
    color: premiumColors.textSoft,
    fontSize: fontSize.base,
    lineHeight: 22,
  },
  list: {
    marginTop: spacing.xl2,
    maxHeight: 360,
  },
  listContent: {
    gap: spacing.base,
  },
  itemCard: {
    flexDirection: 'row',
    gap: spacing.base,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: premiumColors.hairline,
    backgroundColor: premiumColors.panelSoft,
    padding: spacing.base,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: radii.circle,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: premiumColors.glowSoft,
  },
  copy: {
    flex: 1,
  },
  itemTitle: {
    color: premiumColors.text,
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  itemBody: {
    color: premiumColors.textSoft,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  sectionWrap: {
    marginTop: spacing.lg,
    gap: spacing.base,
  },
  sectionTitle: {
    color: premiumColors.text,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  sectionSubtitle: {
    color: premiumColors.textSoft,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  confirmButton: {
    marginTop: spacing.xl2,
    minHeight: 50,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: premiumColors.goldLight,
  },
  confirmButtonDisabled: {
    opacity: 0.75,
  },
  confirmButtonText: {
    color: premiumColors.goldInk,
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.snug,
  },
});

export default TermsConfirmationModal;
