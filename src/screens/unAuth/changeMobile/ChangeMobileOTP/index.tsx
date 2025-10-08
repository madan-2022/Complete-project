import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

import { useNavigation } from '@react-navigation/native';
import { RootState } from '../../../../redux/Store';
import DufaaLogo from '../../../../assets/images/dufaaLogo';
import HeaderImage from '../../../../components/HeaderImage';
import OTPComponent from '../../../../components/OTPComponent';
import Spacing from '../../../../components/Spacing';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import { ImageConstants } from '../../../../constants/ImageConstants';
import UnAuthHeader from '../../registrationFlow/unAuthHeader';
import registerService from '../../registrationFlow/registerService';
import { showToast } from '../../../../utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ResetPasswordOTPScreen = ({ route }) => {
  const { title, type } = route.params;

  const { t } = useTranslation();
  const navigation = useNavigation<any>();
const otpRef = useRef(null);
  const [showError, setShowError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;

  const handleGenerateOtp = async () => {
      const payload = {
        transactionId: createAccount?.TransactionID,
        nationalId: createAccount?.nationalId,
        phoneNumber: createAccount?.mobileNumber,
        deviceId: createAccount?.deviceId,
      };
      try {
        const result = await registerService.generateOtp(payload);
        console.log('result', result);
      } catch (err) {
        console.log('Nafath error:', err);
      }
    };

  const handleOtpComplete = async (otp: string) => {
    setIsLoading(true);

    const payload = {
      nationalId: createAccount?.nationalId,
      mobileNumber: createAccount?.mobileNumber,
      deviceId: createAccount?.deviceId,
      otp: otp,
      transactionId: createAccount?.TransactionID,
      platForm: 'iOS',
      routingKey: 'forgetPassword',
    };

    try {
      const response = await registerService.verifyOTP(payload);
      const resJson = response.data;
      setIsLoading(false);


      //  navigation.navigate('CustomResponseScreen', {
      //         ImageShow: ImageConstants.SuccessResponseImage,
      //         heading: t('Password successfully reset'),
      //         btnText: t('Go to Sign in'),
      //         urlTo: 'SignIn'
      //       });

      // navigation.navigate('CustomResponseScreen', {
      //         ImageShow: ImageConstants.SuccessResponseImage,
      //         heading: t('change-mobile.success'),
      //         btnText: t('change-mobile.done'),
      //         urlTo: 'SignIn'
      //       });
      navigation.navigate('SetPassword',{
        title:"ForgotPassword"
      })

    } catch (error) {
      setIsLoading(false);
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
        showToast(t('otp.OTPLimit'), 'error')
        await AsyncStorage.multiRemove(['nationalId', 'userdetails']);
        navigation.goBack();
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(()=>{
    handleGenerateOtp()
  },[])

  return (
    <View style={styles.container}>
      <HeaderImage />
      <UnAuthHeader
        queryNot={false}
        title={title}
        isBack
      />

      <View style={styles.inner}>
        <DufaaLogo height={60} width={160} />

        <Spacing height={DimensionConstants.twentyFour} />

        <Spacing height={DimensionConstants.sixteen} />

        <Spacing height={DimensionConstants.twentyFour} />

        <OTPComponent
        ref={otpRef}
          onComplete={handleOtpComplete }
          title={t('change-mobile.code')}
        />

        <Spacing height={DimensionConstants.twenty} />
      </View>
    </View>
  );
};

export default ResetPasswordOTPScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  inner: {
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 64,
  },
  messageText: {
    textAlign: 'center',
    color: '#000',
    fontSize: 16,
  },
  boldText: {
    fontWeight: '600',
  },
  subText: {
    textAlign: 'center',
    color: '#CB6B17',
    fontSize: 15,
  },
  timerText: {
    color: '#808080',
    textAlign: 'center',
  },
  resendText: {
    color: '#CB6B17',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
    textDecorationLine: 'underline',
  },
  disabledResend: {
    opacity: 0.4,
  },
});
