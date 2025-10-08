import React, { useRef, useState } from 'react';
import { Alert, Platform, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import { RootStackParamList } from '../../../../../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomText from '../../../../../components/CustomText/CustomText';
import Spacing from '../../../../../components/Spacing';
import { ColorConstants } from '../../../../../constants/ColorConstants';
import OTPComponent from '../../../../../components/OTPComponent';
import BottomSheetModal from '../../../../../components/bottomSheetModal';
import SetPasscodeContent from './SetPasscodeContent';
import DufaaLogo from '../../../../../assets/icons/DufaaLogo';
import HeaderImage from '../../../../../components/HeaderImage';
import ReactNativeBiometrics from 'react-native-biometrics';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/Store';
import api from '../../registerService';
import { useTranslation } from 'react-i18next';
import type { RouteProp } from '@react-navigation/native';
import { UnAuthHeader } from '../../unAuthHeader';
import DeviceInfo from 'react-native-device-info';
import { showToast } from '../../../../../utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';

type OTPScreenRouteProp = RouteProp<RootStackParamList, 'OTPScreen'>;

const SignInMethodsContent: React.FC = () => {
  const { t } = useTranslation();
  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;
const otpRef = useRef(null);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showModal, setShowModal] = useState(false);

  const route = useRoute<OTPScreenRouteProp>();
  const { from, maskedNo } = route.params;

  const handleClick = async () => {
    if (from === 'passcode') {
      navigation.navigate('BioMpinLoginScreen');
    } else if (from === 'biometric') {
      const rnBiometrics = new ReactNativeBiometrics();
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();

      if (available && biometryType) {
        const result = await rnBiometrics.simplePrompt({
          promptMessage: t('signinMethods.confirmIdentity'),
        });

        if (result.success) {
          checkBiometricVerification();
        } else {
          Alert.alert(t('signinMethods.authFailed'));
        }
      } else {
        Alert.alert(t('signinMethods.biometricNotSupported'));
      }
    }
  };

  const checkBiometricVerification = async () => {
    const deviceId = await DeviceInfo.getUniqueId();
    let nid=await AsyncStorage.getItem('nationalId')

    const payload = {
      transactionId: createAccount?.TransactionID,
      isBiometricEnabled: true,
      routingKey: 'OTPScreen',
      deviceId: deviceId,
      nationalId:nid
    };

console.log(payload,"peioiroeiroieor")
    try {
      const response = await api.setBioMetric(payload);
      const resJson = response.data;
      console.log(resJson, 'etyetryetryteytr');
      setShowModal(true);
    } catch (error) {
      console.error('Biometric Verification Error:', error);
    }
  };

  const handleOtpComplete = async (otp: string) => {
    const payload = {
      nationalId: createAccount?.nationalId,
      mobileNumber: createAccount?.mobileNumber,
      deviceId: createAccount?.deviceId,
      otp: otp,
      transactionId: createAccount?.TransactionID,
      platForm: 'iOS',
      routingKey: 'device_registration',
    };

    try {
      const response = await api.verifyOTP(payload);

      const resJson = response.data;
      handleClick();
    } catch (error) {
            if(error?.response?.data?.statusMsg==='MISMATCH_OTP'){
              showToast(t('otp.incorrectOTP'), 'error')
              otpRef.current?.clear(); 
            }
            else if(error?.response?.data?.statusMsg==='ALREADY_USED'){
                     showToast(t("create-account.otpTimeLimit"), 'error')
                      otpRef.current?.clear();
            }
            else if(error?.response?.data?.statusMsg==='ACCOUNT_LOCKED'){
              otpRef.current?.clear();
              await AsyncStorage.multiRemove(['nationalId', 'userdetails']);
              showToast(t('otp.OTPLimit'), 'error')
              navigation.goBack();
            }
    }
  };

  return (
    <View
      style={{
        flex: 1,
        position: 'relative',
        backgroundColor: ColorConstants.white,
      }}
    >
      <HeaderImage />
      <View style={{ height: '100%' }}>
        <UnAuthHeader title={from=="biometric"?"Set Biometric":t('signinMethods.setPasscode')} isBack />

        <Spacing height={Platform?.OS=="ios"?DimensionConstants.oneHundred: DimensionConstants.oneHundredEighty} />
        <View style={{ alignItems: 'center' }}>
          <DufaaLogo
            height={DimensionConstants.sixtyNine}
            width={DimensionConstants.oneHundred}
          />
        </View>

        <OTPComponent
        ref={otpRef}
          onComplete={handleOtpComplete}
          title={
            <CustomText
              h15
              color={'black'}
              h15Style={{ fontWeight: '700', lineHeight: 20 }}
            >
              {t('signinMethods.codeSent')} {`+966${maskedNo}`}
            </CustomText>
          }
          subTitle={t('signinMethods.noCodeReceived')}
        />

        <View style={{ alignItems: 'center' }} />
      </View>
      <BottomSheetModal
        visible={showModal}
        onClose={() => {
          navigation.goBack();
          setTimeout(() => {
            setShowModal(false);
          }, 1000);
        }}
        height={DimensionConstants.threeHundred}
      >
        <SetPasscodeContent
          content={t('signinMethods.biometricSetSuccess')}
          onClose={() => {
            setShowModal(false)
            navigation.goBack();
          }}
        />
      </BottomSheetModal>
    </View>
  );
};

export default SignInMethodsContent;
