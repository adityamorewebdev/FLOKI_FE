import { StyleSheet } from 'react-native';
import { COLORS, colors, fontSize, fontWeight, palette, radii, spacing } from '../../theme';

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay.modalScrim,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl3,
  },
  modalContent: {
    width: '100%',
    maxWidth: 350,
    backgroundColor: colors.background.surface,
    borderWidth: 1,
    borderColor: `${colors.brand.gold}66`,
    borderRadius: radii.lg,
    maxHeight: '80%',
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: spacing.xl3,
    paddingTop: spacing.xl2,
    paddingBottom: spacing.xl4,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.base,
    paddingTop: spacing.sm,
    marginBottom: spacing.xl2,
  },
  leftSpace: {
    width: 44,
    height: 44,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: fontSize.xl3,
    fontWeight: fontWeight.extrabold,
    color: colors.brand.gold,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: `${colors.brand.gold}7A`,
    backgroundColor: `${colors.background.surface}E8`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: fontSize.xl2,
    fontWeight: fontWeight.bold,
    color: colors.brand.gold,
  },

  // Power Card
  powerCard: {
    backgroundColor: colors.background.pill,
    borderWidth: 1,
    borderColor: `${colors.brand.gold}66`,
    borderRadius: radii.lg,
    paddingVertical: spacing.xl3,
    paddingHorizontal: spacing.xl2,
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl2,
  },
  powerValue: {
    fontSize: fontSize.xl4,
    fontWeight: fontWeight.extrabold,
    color: colors.brand.gold,
  },
  powerFree: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  activePill: {
    minHeight: 44,
    paddingHorizontal: spacing.xl3,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: `${colors.brand.gold}8C`,
    backgroundColor: `${colors.brand.gold}1F`,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.base,
    marginTop: spacing.sm,
  },
  activeDot: {
    width: 14,
    height: 14,
    borderRadius: 999,
    backgroundColor: colors.brand.gold,
    shadowColor: colors.brand.gold,
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  activePillText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.extrabold,
    color: colors.brand.gold,
  },

  // Section
  sectionWrap: {
    gap: spacing.xl2,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.base,
    paddingHorizontal: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.extrabold,
    color: colors.brand.gold,
  },
  sectionRate: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.bold,
    color: colors.text.muted,
  },

  // Slider
  sliderRow: {
    flexDirection: 'row',
    gap: spacing.base,
    alignItems: 'center',
  },
  sliderBtn: {
    width: 52,
    height: 52,
    borderRadius: radii.md,
    backgroundColor: colors.background.pill,
    borderWidth: 1,
    borderColor: `${colors.brand.gold}6B`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderBtnText: {
    fontSize: fontSize.xl2,
    fontWeight: fontWeight.bold,
    color: colors.brand.gold,
  },
  sliderTrack: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.brand.gold,
    position: 'relative',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  sliderThumb: {
    width: 18,
    height: 18,
    borderRadius: 999,
    backgroundColor: colors.brand.gold,
    position: 'absolute',
    left: '18%',
    shadowColor: colors.brand.gold,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  // Plans Grid
  plansGrid: {
    flexDirection: 'row',
    gap: spacing.base,
    marginTop: spacing.base,
  },
  planCard: {
    flex: 1,
    minHeight: 86,
    backgroundColor: colors.background.pill,
    borderWidth: 1,
    borderColor: `${colors.brand.gold}66`,
    borderRadius: radii.lg,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  planPrice: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.text.muted,
  },
  planTerm: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.text.muted,
  },

  // Start Button
  startBtn: {
    marginTop: spacing.xl2,
    height: 52,
    borderRadius: 999,
    backgroundColor: colors.brand.gold,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.brand.gold,
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
  },
  startBtnText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.extrabold,
    color: colors.text.inverse,
  },
});
