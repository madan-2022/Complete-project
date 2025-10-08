import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  Button,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { RootState } from '../../../redux/Store';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { ColorConstants } from '../../../constants/ColorConstants';
import { ImageConstants } from '../../../constants/ImageConstants';
import { INPUT_TYPE } from '../../../components/customInput';

import CustomInput from '../../../components/customInput';
import CustomPassword from '../../../components/customPassword';
import CustomButton from '../../../components/CustomButton';
import CustomText from '../../../components/CustomText';
import Spacing from '../../../components/Spacing';
import DufaaLogo from '../../../assets/icons/DufaaLogo';
import Biometrics from '../../../assets/icons/Biometrics';
import Passcode from '../../../assets/icons/Passcode';
import RightSideArrow from '../../../assets/icons/RightSideArrow';
import HeaderImage from '../../../components/HeaderImage';
import globalStyle from '../../../components/globalStyle';

import DeviceInfo from 'react-native-device-info';
import ReactNativeBiometrics from 'react-native-biometrics';
import SignInServices from './SignInServices';
import registerService from '../registrationFlow/registerService';

import {
  idNumberValidation,
  passwordValidation,
} from '../../../utils/Validations';
import CustomLoader from '../../../components/CustomLoader';
import UnAuthHeader from '../registrationFlow/unAuthHeader';
import {
  generateTransactionId,
  maskNumber,
  showToast,
} from '../../../utils/utils';
import BottomSheetModal from '../../../components/bottomSheetModal';
import RegisterModalStatus from '../registrationFlow/registerModalStatus';
import { setCreataRegistration } from '../registrationFlow/registrationSlice';
import LanguageSelectorModal from '../createAccount/LanguageSelectModal';
import ReCaptcha from '../Recaptcha/reCaptcha';

const SignIn: React.FC = () => {
  const [activeStatusModal, setActiveStatusModal] = useState<
    null | 'incorrect_credentials' | 'DEVICE_NOT_REGISTERED'
  >(null);

  const { t } = useTranslation();
  const theme = useSelector((state: RootState) => state.theme.theme);
  const navigation = useNavigation();

  const dispatch = useDispatch();
  const rnBiometrics = new ReactNativeBiometrics();

  const forgetData = useSelector(
    (state: RootState) => state.registration.createAccount,
  );

  const [isLoading, setIsLoading] = useState(false);
  const [nationalId, setNationalId] = useState({
    nationalId: '',
    mpinEnabled: false,
    biometricEnabled: false,
  });

  const schema = Yup.object().shape({
    nationalId: idNumberValidation(t),
    password: passwordValidation(t),
  });
  const [isLanguageModal, setIsLanguageModal] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nationalId: '',
      password: '',
    },
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const handleGenerateOtp = async data => {
    const payload = {
      transactionId: data?.TransactionID,
      nationalId: data?.nationalId,
      phoneNumber: data?.mobileNumber,
      deviceId: data?.deviceId,
    };
    try {
      const result = await registerService.generateOtp(payload);
      console.log('result', result);
    } catch (err) {
      console.log('Generate otp error:', err);
    }
  };

  const reRegisterDevice = async arg => {
    try {
      const uploadedPayload = {
        ...forgetData,
        nationalId: arg.nationalId,
        deviceId: arg?.deviceId,
        mobileNumber: arg.mobileNo,
        TransactionID: generateTransactionId(10).toString(),
      };

      dispatch(setCreataRegistration(uploadedPayload));
      await handleGenerateOtp(uploadedPayload);
    } catch (err) {
      console.log('hello bhaii', err);
    }
  };

  const handleGenerateLognOtp = async arg => {
    try {
      const result = await registerService.generateOtp(arg);
      console.log('OTP result', result);
    } catch (err) {
      console.log('Generate OTP error:', err);
    }
  };

  const handleContinueBtnPress = async (data: any) => {
    setIsLoading(true);
    const deviceId = await DeviceInfo.getUniqueId();

    const payload = {
      nationalId: data.nationalId,
      deviceId,
      password: data.password,
    };

    try {
      const response = await SignInServices.userSignIn(payload);
      await AsyncStorage.setItem('nationalId', data.nationalId);

      console.log('My concerned response', response?.data?.data);

      const updateDetails = {
        contactNo: response?.data?.data?.contact,
        firstName: response?.data?.data?.firstName,
        lastName: response?.data?.data?.lastName,
        age: response?.data?.data?.age,
        national_ID: response?.data?.data?.national_ID,
        hijri_Dob: response?.data?.data?.hijri_Dob,
        dob: response?.data?.data?.dob,
        transactionId: response?.data?.data?.transactionId,
      };

      await AsyncStorage.setItem('userdetails', JSON.stringify(updateDetails));

      dispatch(
        setCreataRegistration({
          mobileNumber: response?.data?.data?.contact,
          nationalId: response?.data?.data?.national_ID,
          startData: '',
          TransactionID: response?.data?.data?.transactionId,
          Random: '20',
          deviceId: deviceId,
        }),
      );

      setIsLoading(false);

      const payloadStatus = {
        transactionId: response?.data?.data?.transactionId,
        nationalId: response?.data?.data?.national_ID,
        phoneNumber: response?.data?.data?.contact,
        deviceId: deviceId,
      };
      console.log(response?.data?.data?.firstLogin, 'firstLogin');
      console.log(response?.data?.data?.transactionId, 'firstLogin');
      if (response?.status) {
        if (!response?.data?.data?.firstLogin) {
          navigation.navigate('Dashboard');
        } else {
          await handleGenerateLognOtp(payloadStatus);
          setTimeout(() => {
            navigation.navigate('ResetPasswordOTPScreen', {
              title: t('common-translation.login'),
              maskedNo: maskNumber(response?.data?.data?.contact),
              type: 'signIn',
            });
          }, 1000);
        }
      }
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        // 'Something went wrong, please try again later';
        t('error-message.GENERIC');

      const mobileNo = error?.response?.data?.data?.contact;

      const getErrorCode = error?.response?.data?.message;

      const payloads = {
        mobileNo: mobileNo,
        nationalId: data.nationalId,
        deviceId: deviceId,
      };

      if (
        getErrorCode === 'DEVICE_NOT_REGISTERED' ||
        getErrorCode === 'incorrect_credentials' ||
        getErrorCode === 'Invalid password'
      ) {
        setActiveStatusModal(error?.response?.data?.message);

        if (getErrorCode === 'DEVICE_NOT_REGISTERED') {
          reRegisterDevice(payloads);
        }
      } else if (errorMsg === 'ACCOUNT_LOCK') {
        showToast(t('error-message.Youhavebeenblocked'), 'error');
      } else {
        showToast(errorMsg, 'error');
      }

      setIsLoading(false);
    } finally {
      setIsLoading(false);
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
        if (success) navigation.navigate('Dashboard');
      } else {
        // Alert.alert(
        //   t('sign-in.notAvailable'),
        //   t('sign-in.biometricNotAvailable'),
        // );
      }
    } catch (error: any) {
      // Alert.alert(t('sign-in.error'), error?.message || 'Something went wrong');
    }
  };

  const fetchPreferences = async () => {
    setIsLoading(true);
    try {
      const id = await AsyncStorage.getItem('nationalId');
      const result = await registerService.getPreferences(Number(id));
      setNationalId(result?.data);
      if (result?.data?.biometricEnabled) {
        handleBiometricAuth();
      }
      setTimeout(() => {
        setIsLoading(false);
      }, 1200);
    } catch (err) {
      const errorMsg =
        err?.response?.data?.message ||
        // 'Something went wrong, please try again later';
        t('Common.something');

      // showToast(errorMsg, 'error');

      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const checkIdAndFetch = async () => {
        try {
          const id = await AsyncStorage.getItem('nationalId');
          if (isActive && id) {
            fetchPreferences();
          }
        } catch (error) {
          console.error('Error reading nationalId:', error);
        }
      };

      checkIdAndFetch();

      // cleanup function
      return () => {
        isActive = false;
      };
    }, []), // add dependencies if needed
  );

  let [name, setName] = useState('');
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        let s = await AsyncStorage.getItem('userdetails');
        const updatedUser = JSON.parse(s || '{}');
        setName(updatedUser?.firstName);
      } catch (error) {
        console.error('Error fetching user details:', error);
      }
    };

    fetchUserDetails();
  }, []);

  const handleVerify = (token: string) => {
    console.log("token---->>", token)
    Alert.alert(token)
    if (token === 'expired') {
      Alert.alert('⚠️ ReCAPTCHA Expired, please try again');
    } else if (token === 'error') {
      Alert.alert('❌ ReCAPTCHA Error, please retry');
    } else {
      Alert.alert('✅ Token Received', token);
      console.log('ReCAPTCHA Token:', token);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {isLoading && <CustomLoader />}
      <HeaderImage />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View>
          <UnAuthHeader
            hideTitle={
              <TouchableOpacity onPress={() => console.log('Switch user')}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ color: '#BD5200' }}>
                    {t('sign-in.switchUsers')}
                  </Text>
                  <Spacing width={6} />
                  <Image
                    source={ImageConstants.switcIcon}
                    style={{ height: 12, width: 10 }}
                  />
                </View>
              </TouchableOpacity>
            }
            languageOnPress={() => setIsLanguageModal(!isLanguageModal)}
          />

          <View
            style={{
              alignSelf: 'center',
              marginVertical: DimensionConstants.twenty,
            }}
          >
            <DufaaLogo height={100} width={100} />
          </View>

          {name && (
            <CustomText
              style={{
                textAlign: 'center',
                fontWeight: '500',
                fontSize: 22,
                width: '100%',
              }}
            >
              Welcome back, {name}
            </CustomText>
          )}
          <Spacing height={20} />
          <View style={[globalStyle.innerPadding, { marginTop: 10 }]}>
            <CustomInput
              name="nationalId"
              control={control}
              maxLength={15}
              label={t('sign-in.idNumber')}
              valueType={INPUT_TYPE.ID}
            />

            <CustomPassword
              name="password"
              control={control}
              label={t('sign-in.password')}
            />

            <Spacing height={DimensionConstants.five} />

            <CustomText
              h15
              h15Style={{
                fontWeight: '600',
                color: theme?.primaryColor,
                marginLeft: DimensionConstants?.five,
              }}
              onPress={() => navigation.navigate('PasswordReset')}
            >
              {t('sign-in.forgotPassword')}
            </CustomText>

            <Spacing height={DimensionConstants.twenty} />

            <CustomButton
              disabled={!watch('nationalId') || !watch('password')}
              title={t('sign-in.signIn')}
              onPress={handleSubmit(handleContinueBtnPress)}
              icon={
                <RightSideArrow
                  color={
                    !watch('nationalId') || !watch('password')
                      ? '#6B5121'
                      : theme?.whiteColor
                  }
                />
              }
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
 <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ReCaptcha
        // For testing, you can skip siteKey → it will use Google test key
        siteKey="6Lfx0KgrAAAAALV4rO9HbCuMkCb3wbjNnlpBBCXy"
        onVerify={handleVerify}
      />
    </View>

      <View style={{ alignItems: 'center' }}>
        {(nationalId?.mpinEnabled || nationalId?.biometricEnabled) && (
          <CustomText style={{ color: ColorConstants.osloGrey, marginTop: 12 }}>
            {t('sign-in.signInWith')}
          </CustomText>
        )}
        <View
          style={{ flexDirection: 'row', margin: DimensionConstants.twenty }}
        >
          {nationalId?.biometricEnabled && (
            <TouchableOpacity
              onPress={handleBiometricAuth}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Biometrics />
              <CustomText style={{ color: ColorConstants.orangeText }}>
                {t('sign-in.biometric')}
              </CustomText>
            </TouchableOpacity>
          )}

          <Spacing width={10} />

          {nationalId?.mpinEnabled ||
            (nationalId?.biometricEnabled && (
              <View
                style={{
                  height: 30,
                  width: 1,
                  backgroundColor: ColorConstants.lightGray,
                }}
              />
            ))}

          <Spacing width={10} />

          {nationalId?.mpinEnabled && (
            <TouchableOpacity
              onPress={() => navigation.navigate('MpinLogin')}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Passcode />
              <CustomText style={{ color: ColorConstants.orangeText }}>
                {t('sign-in.passcode')}
              </CustomText>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={{ flex: 1 }} />
      {/* <Spacing height={100}/> */}
      <View
        style={{
          alignItems: 'center',
          marginBottom: DimensionConstants?.twenty,
        }}
      >
        <TouchableOpacity onPress={() => navigation.navigate('createAccount')}>
          <View style={globalStyle.row}>
            <CustomText
              h14
              h14Style={{
                fontWeight: '600',
                color: theme?.termText,
                textAlign: 'center',
              }}
            >
              {t('sign-in.newCustomer')}{' '}
              <CustomText h14 h14Style={{ color: theme?.primaryColor }}>
                {t('sign-in.createAccount')}
              </CustomText>
            </CustomText>
          </View>
        </TouchableOpacity>

        <CustomText
          onPress={() => navigation.navigate('ChangeMobile', { type: 'login' })}
          style={{
            textAlign: 'center',
            textDecorationLine: 'underline',
            marginBottom: 3,
          }}
        >
          {t('sign-in.changeMobile')}
        </CustomText>
        <CustomText
          onPress={async () => {
            await AsyncStorage.removeItem('nationalId');
            navigation.navigate('Dashboard');
          }}
          style={{ textAlign: 'center', textDecorationLine: 'underline' }}
        >
          {/* {'Guest Users'} */}
          {t('Common.GuestUsers')}
        </CustomText>
      </View>

      <BottomSheetModal
        // visible={true}
        visible={isNaN(activeStatusModal)}
        onClose={() => setActiveStatusModal(null)}
        height={440}
        isLoaderEnable={isLoading}
      >
        <RegisterModalStatus
          verificationCode={activeStatusModal}
          onClose={() => setActiveStatusModal(null)}
        />
      </BottomSheetModal>
      <LanguageSelectorModal
        isVisible={isLanguageModal}
        onClose={() => setIsLanguageModal(false)}
        onSelectLanguage={lang => {
          console.log('Selected language:', lang);
          // You can call i18n.changeLanguage(lang) here
        }}
      />
      {/* temp modal for ===  Your CIF created successfully */}

      {/* <BottomSheetModal
        visible={true}
        // onClose={() => setShowSectorModal(false)}
        height={DimensionConstants.fourFifty}
      >
        <View
          style={{
            alignSelf: 'center',
            marginTop: DimensionConstants.fifty,
            marginBottom: DimensionConstants?.thirty,
          }}
        >
          <Image
            source={ImageConstants?.applicationApproved}
            style={{ width: 84, height: 110 }}
          />
        </View>
        <View>
          <CustomText
            style={{
              fontSize: 25,
              fontWeight: '500',
              color: ColorConstants.black,
              textAlign: 'center',
              margin: DimensionConstants.twelve,
            }}
          >
            Your CIF created successfully
          </CustomText>
        </View>
        <View style={{ flex: 1 }} />
        <CustomButton
          title={'Continue'}
          style={{
            backgroundColor: ColorConstants.black,
            marginHorizontal: DimensionConstants.fifteen,
            marginBottom: DimensionConstants.five,
          }}
        />
      </BottomSheetModal> */}
    </View>
  );
};

export default SignIn;
