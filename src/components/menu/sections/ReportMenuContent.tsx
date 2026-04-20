import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';

type Props = {
  onClose: () => void;
};

const REPORT_STEPS = [
  {
    icon: 'bug-outline',
    title: 'Issue type',
    body: 'Select bugs, payment delays, missing rewards, login trouble, or suspicious activity.',
  },
  {
    icon: 'text-box-edit-outline',
    title: 'Details',
    body: 'Add what happened, when it happened, and any transaction or reward reference.',
  },
  {
    icon: 'paperclip',
    title: 'Attachments',
    body: 'Screenshots and payment receipts help us verify reports faster.',
  },
  {
    icon: 'clock-check-outline',
    title: 'Review timeline',
    body: 'Most reports are reviewed in order, with urgent account and payment issues prioritized.',
  },
];

const ReportMenuContent: React.FC<Props> = ({ onClose }) => (
  <>
    <MenuInfoHeader
      title="Report"
      subtitle="Tell us what went wrong and we will help track it down."
      onClose={onClose}
    />
    <MenuInfoHero icon="flag-outline" />
    <View style={styles.section}>
      {REPORT_STEPS.map(step => (
        <View key={step.title} style={styles.itemCard}>
          <View style={styles.itemIcon}>
            <MaterialCommunityIcons
              name={step.icon}
              size={20}
              color={premiumColors.goldLight}
            />
          </View>
          <View style={styles.itemCopy}>
            <Text style={styles.itemTitle}>{step.title}</Text>
            <Text style={styles.itemBody}>{step.body}</Text>
          </View>
        </View>
      ))}
    </View>
    <MenuInfoCTA label="Submit Report" onPress={onClose} />
  </>
);

export default ReportMenuContent;
