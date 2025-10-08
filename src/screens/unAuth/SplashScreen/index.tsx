import { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { View, Text, Alert, NativeModules } from 'react-native';

import styles from './css/SplashScreenCss';
import BankAlBiladLogo from '../../../assets/images/bankAlBiladlogo';
import SplashScreenBackground from './SplashScreenBackground';
import React from 'react';
import FastImage from 'react-native-fast-image';
import { useSelector } from 'react-redux';
import { RootState } from '@reduxjs/toolkit/query';
import registerService from '../registrationFlow/registerService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import rnBiometrics from 'react-native-biometrics';
import { t } from 'i18next';

const { VPNDetector } = NativeModules;

const SplashScreen = () => {
  const [splashDifImg, setSplashDifImg] = useState('');
  const [vpnDetected, setVpnDetected] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  type NavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'SelectLanguage' | 'VpnConnectionScreen'
  >;
  const navigation = useNavigation<NavigationProp>();

  const { nationalId: nid, intro } = useSelector(
    (state: RootState) => state.loginSlice,
  );

  const getSplashGifDetails = async () => {
    try {
      const result = await registerService.getSplashGif();
      console.log('result', result);
      // setSplashDifImg(result)
    } catch (err) {
      console.log('err', err);
    }
  };

  const handleBiometricAuth = async () => {
    try {
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();
      if (available && biometryType) {
        const { success } = await rnBiometrics.simplePrompt({
          promptMessage: t('sign-in.biometricPrompt'),
        });
        if (success) {
          navigation.navigate('Dashboard');
        } else {
          navigation.navigate('SignIn');
        }
      } else {
        Alert.alert(
          t('sign-in.notAvailable'),
          t('sign-in.biometricNotAvailable'),
        );
        navigation.navigate('SignIn');
      }
    } catch (error) {
      Alert.alert(t('sign-in.error'), error?.message || t('create-account.errorTitle'));
      navigation.navigate('SignIn');
    }
  };

  const fetchPreferencesAndNavigate = async () => {
    try {
      const userData = await AsyncStorage.getItem('userdetails');
      const updatedUser = await JSON.parse(userData || '{}');
      const id = updatedUser?.national_ID;
      if (!id) {
        navigation.navigate('SignIn');
        return;
      }

      const result = await registerService.getPreferences(Number(id));
      const preferences = result?.data;

      if (preferences?.biometricEnabled) {
        navigation.navigate('SignIn');
      } else if (preferences?.mpinEnabled) {
        navigation.navigate('MpinLogin');
      } else {
        navigation.navigate('SignIn');
      }
    } catch (err) {
      console.log(
        'Error fetching preferences:',
        err?.response?.data?.message || err?.message,
      );
      navigation.navigate('SignIn');
    }
  };

  const handleNavigation = () => {
    if (intro && nid !== '') {
      fetchPreferencesAndNavigate();
    } else if (intro && nid == '') {
      navigation.navigate('SignIn');
    } else {
      navigation.navigate('SelectLanguage');
    }
  };

  useEffect(() => {
    getSplashGifDetails();
            handleNavigation();

    // VPNDetector.isVpnActive()
    //   .then(result => {
    //     setVpnDetected(result);
    //     if (result) {
    //       // VPN detected → cancel timeout and go to VPN screen
    //       if (timeoutRef.current) {
    //         clearTimeout(timeoutRef.current);
    //       }
    //       navigation.navigate('VpnConnectionScreen');
    //     } else {
    //       // No VPN → start navigation timeout
    //       timeoutRef.current = setTimeout(() => {
    //         handleNavigation();
    //       }, 8000);
    //     }
    //   })
    //   .catch(err => {
    //     console.log('VPN detection error:', err);
    //     setVpnDetected(false);
    //     // On error, still proceed with normal flow
    //     timeoutRef.current = setTimeout(() => {
    //       handleNavigation();
    //     }, 8000);
    //   });

    // return () => {
    //   if (timeoutRef.current) {
    //     clearTimeout(timeoutRef.current);
    //   }
    // };
  }, [intro, nid]);

  return (
    <View style={styles.container}>
      <SplashScreenBackground />

      <View style={styles.centeredLogoWrapper}>
        <FastImage
          source={require('../../../assets/s.gif') || splashDifImg}
          style={{ width: 200, height: 300 }}
          resizeMode={FastImage.resizeMode.contain}
        />
      </View>

      <View style={styles.poweredWrapper}>
        <Text style={styles.poweredText}>{t('splash.poweredBy')}</Text>
        <BankAlBiladLogo
          width={styles.bankLogo.width}
          height={styles.bankLogo.height}
        />
      </View>
    </View>
  );
};

export default SplashScreen;
