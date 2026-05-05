import React from 'react';
import { ScrollView, View } from 'react-native';
import { styles } from './MenuInfoContent.styles';
import { AppSettingFaqItem, AppSettings } from '../../types/authTypes';
import {
  isMenuInfoSection,
  type MenuInfoSection,
} from './menuInfoContentData';
import ConnectUsMenuContent from './sections/ConnectUsMenuContent';
import FaqMenuContent from './sections/FaqMenuContent';
import AboutMenuContent from './sections/AboutMenuContent';
import NotificationMenuContent from './sections/NotificationMenuContent';
import ReportMenuContent from './sections/ReportMenuContent';
import TermsMenuContent from './sections/TermsMenuContent';
import TransactionHistoryMenuContent from './sections/TransactionHistoryMenuContent';
import LeaderDashboardMenuContent from './sections/LeaderDashboardMenuContent';
import ReferralMenuContent from './sections/ReferralMenuContent';
import OtherAppsMenuContent from './sections/OtherAppsMenuContent';

type Props = {
  section: MenuInfoSection;
  onClose: () => void;
  faqItems?: AppSettingFaqItem[];
  terms?: AppSettings['terms'] | null;
  about?: AppSettings['about'] | null;
  otherApps?: AppSettings['otherApps'] | null;
};

const MenuInfoContent: React.FC<Props> = ({
  section,
  onClose,
  faqItems,
  terms,
  about,
  otherApps,
}) => {
  const renderSection = () => {
    switch (section) {
      case 'about':
        return <AboutMenuContent onClose={onClose} about={about} />;
      case 'notifications':
        return <NotificationMenuContent onClose={onClose} />;
      case 'report':
        return <ReportMenuContent onClose={onClose} />;
      case 'faq':
        return <FaqMenuContent onClose={onClose} faqItems={faqItems} />;
      case 'terms':
        return <TermsMenuContent onClose={onClose} terms={terms} />;
      case 'connectUs':
        return <ConnectUsMenuContent onClose={onClose} />;
      case 'transactionHistory':
        return <TransactionHistoryMenuContent onClose={onClose} />;
      case 'leaderDashboard':
        return <LeaderDashboardMenuContent onClose={onClose} />;
      case 'referral':
        return <ReferralMenuContent onClose={onClose} />;
      case 'otherApps':
        return <OtherAppsMenuContent onClose={onClose} otherApps={otherApps} />;
    }
  };

  return (
    <View
      style={[
        styles.card,
        section === 'connectUs' && styles.compactCard,
        section === 'report' && styles.tallCard,
      ]}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {renderSection()}
      </ScrollView>
    </View>
  );
};

export { isMenuInfoSection };
export type { MenuInfoSection };
export default MenuInfoContent;
