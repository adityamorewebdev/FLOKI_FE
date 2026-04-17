export type MenuInfoSection =
  | 'notifications'
  | 'report'
  | 'faq'
  | 'terms'
  | 'connectUs';

const MENU_INFO_SECTIONS: MenuInfoSection[] = [
  'notifications',
  'report',
  'faq',
  'terms',
  'connectUs',
];

export const isMenuInfoSection = (key: string): key is MenuInfoSection =>
  MENU_INFO_SECTIONS.includes(key as MenuInfoSection);
