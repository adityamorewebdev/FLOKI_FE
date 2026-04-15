import { palette } from './colors';

export const shadows = {
  goldSoft: {
    shadowColor: palette.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 10,
  },
  goldHalo: {
    shadowColor: palette.gold,
    shadowOpacity: 0.9,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 0 },
    elevation: 14,
  },
  goldCard: {
    shadowColor: '#F0C354',
    shadowOpacity: 0.95,
    shadowRadius: 16,
    elevation: 14,
  },
  lift: {
    shadowColor: palette.black,
    shadowOpacity: 0.55,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
    elevation: 10,
  },
  textGold: {
    textShadowColor: palette.gold,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  textInk: {
    textShadowColor: palette.burnInk,
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 2,
  },
} as const;
