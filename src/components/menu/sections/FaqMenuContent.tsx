import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import MenuInfoHero from '../MenuInfoHero';
import { AppSettingFaqItem } from '../../../types/authTypes';

type Props = {
  onClose: () => void;
  faqItems?: AppSettingFaqItem[];
};

const QUESTIONS = [
  {
    icon: 'speedometer',
    title: 'How is mining power calculated?',
    body: 'Your active plan, boosts, and multiplier level combine to estimate current mining speed.',
  },
  {
    icon: 'wallet-outline',
    title: 'When do rewards update?',
    body: 'Rewards refresh after active mining cycles and may take a short time to sync.',
  },
  {
    icon: 'lock-outline',
    title: 'How do I keep my account safe?',
    body: 'Use a secure login method and review security notifications when they appear.',
  },
  {
    icon: 'help-circle-outline',
    title: 'Where can I get more help?',
    body: 'Open Connect Us from the menu and share your account email with a short description.',
  },
];

const normalizeQuestion = (question: AppSettingFaqItem | (typeof QUESTIONS)[number]) => ({
  key: 'question' in question ? question.question : question.title,
  icon: question.icon || 'help-circle-outline',
  title: 'question' in question ? question.question : question.title,
  body: 'answer' in question ? question.answer : question.body,
});

const FaqMenuContent: React.FC<Props> = ({ onClose, faqItems }) => (
  <>
    <MenuInfoHeader
      title="FAQ"
      subtitle="Fast answers for the questions miners ask most often."
      onClose={onClose}
    />
    <MenuInfoHero icon="frequently-asked-questions" />
    <View style={styles.section}>
      {(faqItems && faqItems.length > 0 ? faqItems : QUESTIONS).map(rawQuestion => {
        const question = normalizeQuestion(rawQuestion);

        return (
          <View key={question.key} style={styles.itemCard}>
            <View style={styles.itemIcon}>
              <MaterialCommunityIcons
                name={question.icon as any}
                size={20}
                color={premiumColors.goldLight}
              />
            </View>
            <View style={styles.itemCopy}>
              <Text style={styles.itemTitle}>{question.title}</Text>
              <Text style={styles.itemBody}>{question.body}</Text>
            </View>
          </View>
        );
      })}
    </View>
    <MenuInfoCTA label="View All" onPress={onClose} />
  </>
);

export default FaqMenuContent;
