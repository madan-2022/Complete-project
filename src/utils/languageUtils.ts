// utils/languageUtils.ts
import { I18nManager, Alert } from 'react-native';
import RNRestart from 'react-native-restart';
import { saveToAsyncStorage } from './securityCheck';
import i18n from '../../i18n';

export const handleSelectLanguage = async (languageKey: string) => {
  try {
    // Save language to AsyncStorage
    await saveToAsyncStorage('language', languageKey);

    // Change language in i18n
    await i18n.changeLanguage(languageKey);

    // Handle RTL for Arabic
    const isRTL = languageKey === 'ar';
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.forceRTL(isRTL);

      // Restart app to apply changes
      Alert.alert(
        'Language Changed',
        'App will restart to apply language changes.',
        [
          {
            text: 'OK',
            onPress: () => {
              setTimeout(() => {
                RNRestart.Restart();
              }, 100);
            },
          },
        ]
      );
    }
  } catch (error) {
    console.log('Language selection error:', error);
    Alert.alert('Error', 'Failed to change language. Please try again.');
  }
};
