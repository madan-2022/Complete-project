import React from 'react';
import { SafeAreaView, View, Text, Image } from 'react-native';
import { styles } from './css/BioSignInCss';
import HeaderImage from '../../../components/HeaderImage';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../navigation/types';
import PinInputPad from '../../../components/PinInputPad/index';
import { t } from 'i18next';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignIn'>;

const BioSignIn: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const handleSuccess = () => {
    console.log('PIN correct. Logging in...');
    // Navigate to dashboard here
    navigation.navigate('Dashboard');
  };

  const handleFailure = (attempts: number) => {
    console.log(`Wrong PIN. Attempt ${attempts}/3`);
    if (attempts >= 3) {
      navigation.navigate('SignIn');
    }
  };

  const handleBiometricPress = () => {
    console.log('Biometric auth pressed');
  };

  const handleCantSignIn = () => {
    console.log("Can't sign in pressed");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View>
        <View style={styles.imageContainer}>
          <HeaderImage>
            <View style={styles.iconContainer}>
              <Image
                source={{
                  uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/Q5oQRVDzT5/rvynpb05_expires_30_days.png',
                }}
                style={styles.iconImage1}
              />
              <Image
                source={{
                  uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/Q5oQRVDzT5/d6d40mte_expires_30_days.png',
                }}
                style={styles.iconImage2}
              />
            </View>
          </HeaderImage>
          <Image
            source={{
              uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/Q5oQRVDzT5/6zgbzoik_expires_30_days.png',
            }}
            style={styles.overlayImage}
          />
        </View>

        <Text style={styles.greetingText}>{t("Common.GoodEvening")}, Maher</Text>

        <PinInputPad
          instructionText={t('otp.EnterPin')}
          totalDigits={6}
          correctPin="123456"
          onSuccess={handleSuccess}
          onFailure={handleFailure}
          onBiometricPress={handleBiometricPress}
          onCantSignInPress={handleCantSignIn}
        />
      </View>
    </SafeAreaView>
  );
};

export default BioSignIn;
