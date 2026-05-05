export type MenuInfoSection =
  | 'about'
  | 'notifications'
  | 'report'
  | 'faq'
  | 'terms'
  | 'connectUs'
  | 'transactionHistory'
  | 'leaderDashboard'
  | 'referral'
  | 'otherApps';

const MENU_INFO_SECTIONS: MenuInfoSection[] = [
  'about',
  'notifications',
  'report',
  'faq',
  'terms',
  'connectUs',
  'transactionHistory',
  'leaderDashboard',
  'referral',
  'otherApps',
];

export const isMenuInfoSection = (key: string): key is MenuInfoSection =>
  MENU_INFO_SECTIONS.includes(key as MenuInfoSection);
