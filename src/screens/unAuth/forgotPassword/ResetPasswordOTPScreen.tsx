import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import HeaderImage from '../../../components/HeaderImage';
import DufaaLogo from '../../../assets/icons/DufaaLogo';
import Spacing from '../../../components/Spacing';
import OTPComponent from '../../../components/OTPComponent';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import registerService from '../registrationFlow/registerService';
import { setVerifiedOtp } from '../registrationFlow/registrationSlice';
import { RootStackParamList } from '../../../navigation/types';
import CustomLoader from '../../../components/CustomLoader';
import CustomText from '../../../components/CustomText';
import UnAuthHeader from '../registrationFlow/unAuthHeader';
import { ImageConstants } from '../../../constants/ImageConstants';
import BottomSheetModal from '../../../components/bottomSheetModal';
import SignInMethodsContent from '../registrationFlow/setPassword/signInMethods/SignInMethodsContent';
import { showToast } from '../../../utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ResetPasswordOTPScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const route = useRoute<RouteProp<RootStackParamList, 'SetPassword'>>();
  const { title, type, maskedNo, originForm } = route.params ?? {};
const otpRef = useRef(null);
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.theme);
  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;
  const [showSignInMethodModal, setShowSignInMethodModal] = useState(false);

  const handleOtpComplete = async (otp: string) => {
    setIsLoading(true);
    const payload = {
      nationalId: createAccount?.nationalId,
      mobileNumber: createAccount?.mobileNumber,
      deviceId: createAccount?.deviceId,
      otp,
      transactionId: createAccount?.TransactionID,
      platForm: 'iOS',
      routingKey: type === 'registerDevice' ? 'REREGISTER_DEVICE' : 'signup',
    };

    try {
      const result = await registerService.verifyOTP(payload);
      console.log(result, "The OTP VErify response")
      dispatch(setVerifiedOtp(otp));

      if (originForm === 'nafathfailed') {
        navigation.navigate('SetPassword');
      }

      if (type === 'signIn') {
        // navigation.navigate('Dashboard');
        setShowSignInMethodModal(true)
      }

      if (type === 'changeMobile') {
        navigation.navigate('CustomResponseScreen', {
          ImageShow: ImageConstants.SuccessResponseImage,
          heading: t('change-mobile.mobile_number_reset_success'),
          btnText: t('Account.GotoSignin'),
          urlTo: 'SignIn',
          title: t("change-mobile.changeMobile"),
        });
      } else if (type === 'registerDevice') {
        navigation.navigate('CustomResponseScreen', {
          ImageShow: ImageConstants.SuccessResponseImage,
          heading: t('Account.Devicesuccessfullyregistered'),
          btnText: t('Account.GotoSignin'),
          urlTo: 'SignIn',
          title: title,
        });
      } else if (type === 'forgetPassword') {
        navigation.navigate('SetPassword', { title: t('otp.title') });
      }else if(type==="signIn"){

      } 
      else {
        console.log('hello');
      }
    } catch (error) {
      console.log("Through reset paasword")
      console.log("Wrong OTP Response", error?.response)
      if(error?.response?.data?.statusMsg==='MISMATCH_OTP'){
        showToast(t("otp.incorrectOTP"), 'error')
        otpRef.current?.clear(); 
      }
      else if(error?.response?.data?.statusMsg==='ALREADY_USED'){
        showToast(t("create-account.otpTimeLimit"), 'error')
        otpRef.current?.clear();
      }
      else if(error?.response?.data?.statusMsg==='ACCOUNT_LOCKED'){
        otpRef.current?.clear();
        showToast(t("otp.OTPLimit"), 'error')
        await AsyncStorage.multiRemove(['nationalId', 'userdetails']);
        navigation.goBack();
      }
    } finally {
      setIsLoading(false);
    }
  };
  const [maskedNumber, setMaskedNumber] = useState('');
  console.log(type,"djkjfkdjfjdkjfjd")

  return (
    <View style={styles.container}>
      {isLoading && <CustomLoader />}
      <HeaderImage />
      <UnAuthHeader title={title} isBack queryNot={false} />

      <View style={styles.inner}>
        <DufaaLogo height={60} width={160} />

        <OTPComponent
         ref={otpRef}
          onComplete={handleOtpComplete}
          title={
            <CustomText
              h15
              color={theme?.primaryTextColor}
              h15Style={{ fontWeight: '700', lineHeight: 20 }}
            >
              {type ? t('otp.voiceMessage') : t('otp.smsMessage')} +
              {+'966' + maskedNo || '966*** ***'}
            </CustomText>
          }
          subTitle={type ? t('otp.noVoice') : t('otp.noSms')}
          showError=""
          type={type}
        />

        <Spacing height={DimensionConstants.twenty} />
      </View>
         <BottomSheetModal
                visible={showSignInMethodModal}
                onClose={() => setShowSignInMethodModal(false)}
                height={DimensionConstants.fiveHundred}
              >
                <SignInMethodsContent
                  onClose={() => {
                    setShowSignInMethodModal(false);
                    setTimeout(() => {
                        navigation.navigate('Dashboard')
                    }, 600);
                  }}
                  setShowSignInMethodModal={setShowSignInMethodModal}
                  maskedNumber={maskedNumber}
                />
              </BottomSheetModal>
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
    marginTop: DimensionConstants.forty,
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
