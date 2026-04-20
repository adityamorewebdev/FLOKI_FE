import { StyleSheet } from 'react-native';
import { premiumColors } from '../../theme/premiumTheme';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: premiumColors.ink,
  },
  content: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
    backgroundColor: premiumColors.ink,
  },
  texture: {
    ...StyleSheet.absoluteFill,
    opacity: 0.18,
  },
  textureImage: {
    opacity: 0.9,
  },
  base: {
    ...StyleSheet.absoluteFill,
    backgroundColor: premiumColors.night,
  },
  topWash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '58%',
    backgroundColor: premiumColors.deepNavy,
    opacity: 0.78,
  },
  bottomVignette: {
    position: 'absolute',
    left: -40,
    right: -40,
    bottom: -120,
    height: 340,
    borderRadius: 220,
    backgroundColor: premiumColors.ink,
    opacity: 0.86,
  },
  majorGlow: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: premiumColors.glowStrong,
    shadowColor: premiumColors.gold,
    shadowOpacity: 0.8,
    shadowRadius: 44,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  accentGlow: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: premiumColors.glowSoft,
  },
  home: {
    top: -120,
    left: '50%',
    marginLeft: -150,
  },
  wallet: {
    top: 76,
    right: -105,
    transform: [{ scaleX: 1.55 }],
  },
  reward: {
    top: 172,
    left: '50%',
    marginLeft: -150,
    transform: [{ scale: 1.18 }],
  },
  account: {
    top: 56,
    left: '50%',
    marginLeft: -105,
    opacity: 0.74,
  },
  homeAccent: {
    top: 110,
    left: -90,
  },
  walletAccent: {
    bottom: 170,
    left: -80,
    transform: [{ scaleX: 1.7 }],
  },
  rewardAccent: {
    top: 330,
    right: -70,
  },
  accountAccent: {
    bottom: 150,
    left: '50%',
    marginLeft: -105,
    opacity: 0.58,
  },
  beam: {
    position: 'absolute',
    height: 2,
    width: 380,
    backgroundColor: 'rgba(230, 200, 106, 0.42)',
    shadowColor: premiumColors.goldLight,
    shadowOpacity: 0.45,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  homeBeam: {
    top: 132,
    left: -76,
    transform: [{ rotate: '-4deg' }],
  },
  walletBeam: {
    top: 185,
    right: -120,
    transform: [{ rotate: '-28deg' }],
  },
  rewardBeam: {
    top: 248,
    left: -110,
    transform: [{ rotate: '32deg' }],
  },
  accountBeam: {
    top: 202,
    left: -120,
    opacity: 0.32,
    transform: [{ rotate: '8deg' }],
  },
  beamTwo: {
    bottom: 208,
    right: -120,
    width: 320,
    opacity: 0.2,
    transform: [{ rotate: '-36deg' }],
  },
  spark: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: premiumColors.goldLight,
    shadowColor: premiumColors.goldLight,
    shadowOpacity: 0.7,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 0 },
  },
  homeSpark: {
    top: 260,
    left: '28%',
  },
  walletSpark: {
    top: 230,
    left: '68%',
  },
  rewardSpark: {
    top: 300,
    left: '52%',
    width: 7,
    height: 7,
  },
  accountSpark: {
    top: 280,
    left: '48%',
    opacity: 0.55,
  },
  sparkTwo: {
    top: 430,
    right: 46,
    opacity: 0.6,
  },
  sparkThree: {
    bottom: 250,
    left: 42,
    opacity: 0.5,
  },
  readabilityScrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(2, 6, 23, 0.34)',
  },
});
