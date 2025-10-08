import { View, Text, ScrollView, Alert, I18nManager } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import SelectLanguageImage from '../../../components/SelectLanguageImage';
import styles from './css/SelectlanguageCss';
import React, { useEffect, useState } from 'react';
import HeaderImage from '../../../components/HeaderImage';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import {
  checkDevOptions,
  checkIfRooted,
  checkVPNConnection,
  saveToAsyncStorage,
} from '../../../utils/securityCheck';
import SvgComponent from '../../../assets/SvgComponent';
import i18next from 'i18next';
import RNRestart from 'react-native-restart';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../components/CustomButton';
import { DimensionConstants, height, width } from '../../../constants/DimensionConstants';
import onboardingHeader from '../../auth/registrationFlow/OnboardingHeader';
import CustomLoader from '../../../components/CustomLoder';
import ToastMessage from '../../../components/ToastMessage/ToastMessage';
import CustomText from '../../../components/CustomText';
import DufaaLogo from '../../../assets/images/dufaaLogo';

const SelectLanguage: React.FC = () => {
  type NavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'OnBoarding'
  >;

  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const theme = useSelector((state: RootState) => state.theme.theme);

  const [selectedLanguage, setSelectedLanguage] = useState<string>('en');
  const [isLanguageReady, setIsLanguageReady] = useState<boolean>(false);

  const checkStatuses = async () => {
    try {
      const [vpn, isRooted, devenabled] = await Promise.all([
        checkVPNConnection(),
        checkIfRooted(),
        checkDevOptions(),
      ]);
      console.log(vpn, 'kkkkkkk1111222', isRooted, 'iioioioioio', devenabled);
    } catch (error) {
      console.error('Error checking statuses:', error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      checkStatuses();
    }, []),
  );

  useEffect(() => {
    // Wait for i18n to be ready
    const initializeLanguage = async () => {
      if (i18n.isInitialized) {
        setSelectedLanguage(i18n.language);
        setIsLanguageReady(true);
      } else {
        const unsubscribe = i18n.on('initialized', () => {
          setSelectedLanguage(i18n.language);
          setIsLanguageReady(true);
          unsubscribe();
        });
      }
    };

    initializeLanguage();

    // Listen for language changes
    const handleLanguageChange = (lng: string) => {
      setSelectedLanguage(lng);
    };

    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  const handleLanguageSelection = async (languageKey: string) => {
    try {
      // Save to AsyncStorage
      await saveToAsyncStorage('language', languageKey);

      // Change language
      await i18n.changeLanguage(languageKey);
      setSelectedLanguage(languageKey);

      // Handle RTL for Arabic
      const isRTL = languageKey === 'ar';
      if (I18nManager.isRTL !== isRTL) {
        I18nManager.forceRTL(isRTL);
        // Show alert before restart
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
          ],
        );
      }
    } catch (error) {
      console.log('Language selection error:', error);
      Alert.alert('Error', 'Failed to change language. Please try again.');
    }
  };

  const handleEnglishSelection = async val => {
    await handleLanguageSelection(val);

    navigation.navigate('OnBoarding');
  };

  // Show loading state while i18n is initializing
  if (!isLanguageReady) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: 'center', alignItems: 'center' },
        ]}
      >
        <Text>{t('splash.Loading')}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <HeaderImage />
        <Text style={{ color: theme.primaryColor }}>{t(' ')}</Text>

        <View style={styles.introSection}>
          <DufaaLogo  height={150} width={150}/>
          <View style={styles.introTextContainer}>
            <CustomText h20 color="#65554F" h20Style={styles.headingArabic}>
              التمويل السهل
            </CustomText>
            <CustomText h20 color="#65554F" h20Style={{}}>
              {t('splash.EasyLending')}
            </CustomText>
          </View>
        </View>

        <View style={styles.languageButtonsContainer}>
          <View style={styles.languagePrompt}>
            <CustomText h14 h14Style={styles.languageLabelArabic}>
              اختر لغتك المفضلة
            </CustomText>
            <CustomText h14 h14Style={styles.languageLabelEnglish}>
              {t('splash.SelectPreferredLanguage')}
            </CustomText>
          </View>

          <View style={styles.buttonStyle}>
            <CustomButton
              // disabled
              title={'عربي'}
              // onPress={() => {}}
              onPress={() => handleEnglishSelection('ar')}
              style={{ flex: 1 }}
            />
            <View style={styles.buttonGap}></View>
            <CustomButton
              title={t('create-account.English')}
              onPress={() => handleEnglishSelection('en')}
              style={{ flex: 1 }}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default SelectLanguage;