import React, { useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MenuInfoCTA from '../MenuInfoCTA';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import { colors, premiumColors } from '../../../theme';
import { validateEmail } from '../../../utils/validators';

type Props = {
  onClose: () => void;
};

type TouchedState = {
  email: boolean;
  description: boolean;
};

const validateDescription = (description: string): string | undefined => {
  if (!description.trim()) {
    return 'Description is required';
  }
  return undefined;
};

const ConnectUsMenuContent: React.FC<Props> = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [touched, setTouched] = useState<TouchedState>({
    email: false,
    description: false,
  });

  const emailError = touched.email ? validateEmail(email) : undefined;
  const descriptionError = touched.description
    ? validateDescription(description)
    : undefined;

  const handleEmailChange = (nextEmail: string) => {
    setEmail(nextEmail.toLowerCase());
  };

  const handleSubmit = () => {
    setTouched({ email: true, description: true });

    const nextEmailError = validateEmail(email);
    const nextDescriptionError = validateDescription(description);

    if (nextEmailError || nextDescriptionError) {
      return;
    }

    Alert.alert('Submitted', 'Your message has been submitted.');
    onClose();
  };

  return (
    <>
      <MenuInfoHeader
        title="Connect Us"
        subtitle="Send your message to the FLOKI support team."
        onClose={onClose}
      />
      <View style={styles.compactHeroWrap}>
        <View style={styles.iconCore}>
          <MaterialCommunityIcons
            name="share-variant-outline"
            size={42}
            color={colors.text.onGold}
          />
        </View>
      </View>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Email</Text>
          <TextInput
            value={email}
            onChangeText={handleEmailChange}
            onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
            placeholder="email"
            placeholderTextColor={premiumColors.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            style={[styles.input, emailError && styles.inputError]}
          />
          {!!emailError && <Text style={styles.errorText}>{emailError}</Text>}
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Description</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            onBlur={() =>
              setTouched(prev => ({ ...prev, description: true }))
            }
            placeholder="description"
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
      </View>

      <MenuInfoCTA label="Submit" onPress={handleSubmit} />
    </>
  );
};

export default ConnectUsMenuContent;
