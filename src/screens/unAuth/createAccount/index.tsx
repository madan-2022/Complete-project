import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm, useWatch } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import DeviceInfo from 'react-native-device-info';
import { RootState } from '../../../redux/Store';
import CustomButton from '../../../components/CustomButton';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import CustomInput, { INPUT_TYPE } from '../../../components/customInput';
import {
  Text,
  View,
  Alert,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  I18nManager,
} from 'react-native';
import globalStyle from '../../../components/globalStyle';
import CustomText from '../../../components/CustomText';
import CustomDatePicker from '../../../components/FormComponent/customDatePicker';
import CustomCheckbox from '../../../components/CustomCheckbox';
import Spacing from '../../../components/Spacing';
import NafathVerifyScreen from '../../unAuth/registrationFlow/userVerfication/nafathVerifyScreen';
import BottomSheetModal from '../../../components/bottomSheetModal';
import OTPComponent from '../../../components/OTPComponent';
import HeaderImage from '../../../components/HeaderImage';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import api from '../../unAuth/registrationFlow/registerService';
import {
  idNumberValidation,
  phoneValidation,
} from '../../../utils/Validations';
import { setCreataRegistration } from '../../unAuth/registrationFlow/registrationSlice';
import CustomLoader from '../../../components/CustomLoader';
import registerService from '../../unAuth/registrationFlow/registerService';
import { generateTransactionId, showToast } from '../../../utils/utils';
import RegisterModalStatus from '../../unAuth/registrationFlow/registerModalStatus';
import RightSideArrow from '../../../assets/icons/RightSideArrow';
import UnAuthHeader from '../registrationFlow/unAuthHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TickIcon from '../../../assets/icons/TickIcon';
import HijriDatePicker from './calendar/hijriDatePicker';
import LanguageSelectorModal from './LanguageSelectModal';
import useCurrentLang from '../../../utils/useCurrentLang';
const hijriToGregorian = (
  hijriYear: number,
  hijriMonth: number,
  hijriDay: number,
) => {
  // Using a more accurate algorithm for Hijri to Gregorian conversion
  // This is based on the Islamic calendar calculation

  const hijriEpoch = 1948439.5; // Julian day number for Hijri epoch (July 16, 622 CE)

  // Calculate total days from Hijri epoch
  const totalDays =
    (hijriYear - 1) * 354.367 + (hijriMonth - 1) * 29.53059 + (hijriDay - 1);

  // Convert to Julian day number
  const julianDay = hijriEpoch + totalDays;

  // Convert Julian day to Gregorian date
  const a = Math.floor(julianDay + 0.5) + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);

  const day = e - Math.floor((153 * m + 2) / 5) + 1;
  const month = m + 3 - 12 * Math.floor(m / 10);
  const year = 100 * b + d - 4800 + Math.floor(m / 10);

  return new Date(year, month - 1, day); // month - 1 because JS months are 0-indexed
};

const calculateAgeFromHijri = (
  hijriYear: number,
  hijriMonth: number,
  hijriDay: number,
): number => {
  // Set your current Hijri date (or use ummalqura-calendar if available)
  const currentHijriYear = 1447;
  const currentHijriMonth = 2;
  const currentHijriDay = 5;

  let age = currentHijriYear - hijriYear;

  if (
    currentHijriMonth < hijriMonth ||
    (currentHijriMonth === hijriMonth && currentHijriDay < hijriDay)
  ) {
    age -= 1;
  }

  return age;
};

const isValidHijriDate = (dateString: string): boolean => {
  if (!dateString) return false;

  // Expect DD-MM-YYYY
  const hijriRegex = /^(\d{2})-(\d{2})-(\d{4})$/;
  const match = dateString.match(hijriRegex);
  if (!match) return false;

  const day = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const year = parseInt(match[3], 10);

  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 30) return false;

  const currentHijriYear = 1447; // 👈 Adjust this dynamically if needed
  const minYear = currentHijriYear - 70; // max age = 70
  const maxYear = currentHijriYear - 18; // min age = 18

  if (year < minYear || year > maxYear) {
    console.log('Invalid year:', year);
    return false;
  }

  return true;
};

const CreateAccount: React.FC = () => {
  type NavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'SetPassword',
    'ChangeMobile'
  >;

  const [registrationStep, setRegistrationStep] = useState<
    | null
    | 'CREATE_ACCOUNT'
    | 'NAFATH_VERIFIED'
    | 'TAHAQUQ_VERIFIED'
    | 'OTP_VERIFIED'
    | 'SET_PASSWORD'
  >(null);

  const [activeStatusModal, setActiveStatusModal] = useState<
    | null
    | 'account_exists'
    | 'registration_failed'
    | 'FAILED_IN_BAB'
    | 'waitlist'
    | 'mobile_verification_failed'
    | 'NAFATH_FAILED'
  >(null);

  // Added for calendar
  const [calendarModalVisible, setCalendarModalVisible] = useState(false);
  const [selectedCalendar, setSelectedCalendar] = useState<
    'Gregorian' | 'Hijri'
  >('Gregorian');
  const [selectedCalendarType, setSelectedCalendarType] = useState<
    'Gregorian' | 'Hijri'
  >('Gregorian');
  const [showGregorianPicker, setShowGregorianPicker] = useState(false);
  const [showHijriPicker, setShowHijriPicker] = useState(false);
  const [hijriDisplayDate, setHijriDisplayDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<NavigationProp>();
  const [verificationModel, setVerificationModel] = useState(false);
  const [otpVerificationModel, setOtpVerificationModel] = useState(false);
  const [showError, setShowError] = useState(null);
  const [isLanguageModal, setIsLanguageModal] = useState(false);

  const [showState, setShowState] = useState(false);

  // Add this state to store the selected Hijri date values
  const [selectedHijriDate, setSelectedHijriDate] = useState({
    day: 10,
    month: 6,
    year: 1446,
  });
  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const theme = useSelector((state: RootState) => state.theme.theme);
  const otpRef = useRef(null);
  // Updated schema with Hijri validation
  const schema = Yup.object().shape({
    nationalId: idNumberValidation(t),
    mobileNo: phoneValidation(t),
    dateofBirth: Yup.string()
      .required(t('validation.DateofBirthIsRequired'))
      .test('valid-date', t('validation.Invaliddate'), function (value) {
        const { parent } = this;
        const nationalId = parent.nationalId;

        if (!value) return false;

        // Saudi National ID – use Hijri
        if (nationalId && nationalId.startsWith('1')) {
          const match = hijriDisplayDate.match(/^(\d{2})-(\d{2})-(\d{4})$/);

          if (!match) return false;

          const day = parseInt(match[1], 10);
          const month = parseInt(match[2], 10);
          const year = parseInt(match[3], 10);

          if (month < 1 || month > 12 || day < 1 || day > 30) return false;

          const age = calculateAgeFromHijri(year, month, day);
          return age >= 18 && age <= 70;
        } else {
          // Gregorian fallback
          const date = new Date(value);
          if (!(date instanceof Date) || isNaN(date.getTime())) return false;

          const today = new Date();
          let age = today.getFullYear() - date.getFullYear();
          const m = today.getMonth() - date.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < date.getDate())) {
            age--;
          }

          return age >= 18 && age <= 70;
        }
      })

      .test('age-validation', t('validation.AgeLimit'), function (value) {
        const { parent } = this;
        const nationalId = parent.nationalId;

        if (!value) return false;

        let age;

        if (nationalId && nationalId.startsWith('1') && hijriDisplayDate) {
          // For Hijri dates, extract year, month, day and calculate age
          const [day, month, year] = hijriDisplayDate.split('-').map(Number);

          // Validate the extracted values
          if (!year || !month || !day) return false;

          // Calculate age from Hijri date
          age = calculateAgeFromHijri(year, month, day);
        } else {
          // For Gregorian dates
          const birthDate = new Date(value);
          if (!birthDate || isNaN(birthDate.getTime())) return false;

          const today = new Date();
          age = today.getFullYear() - birthDate.getFullYear();
          const monthDiff = today.getMonth() - birthDate.getMonth();

          // Adjust age if birthday hasn't occurred this year
          if (
            monthDiff < 0 ||
            (monthDiff === 0 && today.getDate() < birthDate.getDate())
          ) {
            age = age - 1;
          }
        }

        // Check if age is between 18 and 70 (inclusive)
        console.log('Calculated age:', age); // For debugging
        return age >= 18 && age <= 70;
      }),
    acceptTerms: Yup.boolean().oneOf([true], 'Terms must be accepted'),
    agreement: Yup.boolean().oneOf([true], 'Agreement must be accepted'),
  });

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: {
      nationalId: '',
      mobileNo: '',
      dateofBirth: '',
      acceptTerms: false,
      agreement: false,
    },
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const watchedMobile = useWatch({ control, name: 'mobileNo' });
  const isMobileValid = /^5\d{8}$/.test(watchedMobile ?? '');

  // Updated date picker press handler
const handleDatePickerPress = () => {
  Keyboard.dismiss();
  const nationalId = watch('nationalId');
  
  if (nationalId.startsWith('1')) {
    // Saudi National ID - automatically use Hijri calendar
    setSelectedCalendarType('Hijri');
    setSelectedCalendar('Hijri');
    setShowHijriPicker(true);
    setShowGregorianPicker(false);
  } else if (nationalId.startsWith('2')) {
    // ID starting with 2 - show calendar selection modal
    setCalendarModalVisible(true);
  } else {
    // Other IDs - automatically use Gregorian calendar
    setSelectedCalendarType('Gregorian');
    setSelectedCalendar('Gregorian');
    setShowGregorianPicker(true);
    setShowHijriPicker(false);
  }
};

  // Updated Hijri date confirmation handler
  const handleHijriDateConfirm = ({ year, month, day }) => {
    const gregorianDate = hijriToGregorian(year, month, day);
    const isoString = gregorianDate.toISOString().split('T')[0];
    const hijriFormatted = `${String(day).padStart(2, '0')}-${String(
      month,
    ).padStart(2, '0')}-${year}`;

    // Store the selected Hijri date values
    setSelectedHijriDate({ day, month, year });

    // Set both the form value and display value
    setValue('dateofBirth', isoString);
    setHijriDisplayDate(hijriFormatted);
    setSelectedCalendarType('Hijri');
    setShowHijriPicker(false);

    // Trigger validation
    setValue('dateofBirth', isoString, { shouldValidate: true });
    setTimeout(async () => {
      await trigger('dateofBirth');
    }, 0);
  };

  const handleContinueBtnPress = async (data: any) => {
    console.log('Pressed Create Account');
    setIsLoading(true);

    const deviceId = await DeviceInfo.getUniqueId();
    // const deviceId = 'DEVICEAiE757';
    const ip = '192.0.2.89';

    const latitude = 51.507351;
    const longitude = -0.127758;

    let s = generateTransactionId(10).toString();

    // Use the appropriate date format based on calendar type
    const dateOfBirth =
      selectedCalendarType === 'Hijri' ? hijriDisplayDate : data.dateofBirth;

    const payload = {
      deviceId,
      transactionId: s,
      mobileNumber: '966' + data.mobileNo,
      nationalId: data.nationalId,
      latitude,
      longitude,
      dateofBirth: dateOfBirth,
      routingKey: 'signup',
    };

    await AsyncStorage.setItem('mobileno', data?.mobileNo);
    await AsyncStorage.setItem('tid', s);

    // nationalId for resume funcationality
    await AsyncStorage.setItem('nationalIdResume', data.nationalId);

    try {
      const response = await api.createUser(payload);
      const resJson = response?.data?.data?.data;

      setIsLoading(false);
      if (resJson) {
        const requireForResume = {
          deviceId,
          transactionId: s,
          mobileNumber: '966' + data.mobileNo,
          nationalId: data.nationalId,
          touchpoint: 'CREATE_ACCOUNT',
        };

        await handleResumeJourney(requireForResume, payload);

        dispatch(
          setCreataRegistration({
            mobileNumber: data.mobileNo,
            nationalId: data.nationalId,
            startData: data?.startData,
            TransactionID: s,
            Random: resJson?.Random,
            deviceId: deviceId,
          }),
        );
        setVerificationModel(true);
      } else {
        showToast(t('Common.something'), 'error');
      }
    } catch (error: any) {
      setIsLoading(false);

      console.log('Catch Runs');
      const updateStatus = error?.response?.data?.data?.statusMsg;
      console.log(error, 'error message on create account');
      const errorMsg =
        error?.response?.data?.data?.statusMsg || t('Common.something');

      if (updateStatus === 'Account already exists') {
        showToast(
          t('error-message.YouarealreadyregisteredPleaseLogin'),
          'error',
        );

        setTimeout(() => {
          navigation.navigate('SignIn');
        }, 500);
      } else if (
        updateStatus === 'FAILED_IN_BAB' ||
        updateStatus === 'CREATE_NEW_USER_ERROR' ||
        updateStatus === 'BAB_SERVICE_ERROR' ||
        updateStatus === 'NAFATH_SERVICE_ERROR'
      ) {
        setActiveStatusModal(updateStatus);
      } else if (errorMsg === 'ACCOUNT_LOCK') {
        showToast(t('error-message.Youhavebeenblocked'), 'error');
      } else {
        showToast(errorMsg, 'error');
      }
    } finally {
      setIsLoading(false);
    }
  };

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

  const handleNafthVerification = async () => {
    try {
      console.log('Nafath verification started');
      await handleGenerateOtp();
      // setOtpVerificationModel(true); // This will be handled by NafathVerifyScreen
    } catch (err) {
      console.log('Nafath error:', err);
    }
  };

  const handleResumeJourney = async (arg, lastPayload) => {
    try {
      const payload = {
        userId: arg?.nationalId,
        deviceId: arg?.deviceId,
        mobile: arg?.mobileNumber,
        touchpoint: arg?.touchpoint,
        customerData: lastPayload,
        coolingPeriodMinutes: 15,
      };

      const result = await registerService.setResumeJourney(payload);

      console.log('result====?result?result', result);
    } catch (err) {
      console.log('hello');
    }
  };

  const handleResumeFlow = (currentStep: string) => {
    switch (currentStep) {
      case 'CREATE_ACCOUNT':
        navigation.navigate('createAccount');
        break;
      case 'NAFATH_VERIFIED':
        setVerificationModel(true);
        break;
      case 'TAHAQUQ_VERIFIED':
        navigation.navigate('ChangeMobile', { type: 'nafathfailed' });
        break;
      case 'OTP_VERIFIED':
        setOtpVerificationModel(true);
        break;
      case 'SET_PASSWORD':
        navigation.navigate('SetPassword');
        break;
      default:
        console.log('Hiii');
        break;
    }
  };

  const getResumeJourney = async () => {
    const nationalIdRe = await AsyncStorage.getItem('nationalIdResume');
    const deviceId = await DeviceInfo.getUniqueId();
    try {
      const payload = {
        nationalId: nationalIdRe,
        deviceId: deviceId,
      };
      const result = await registerService.getResumeJourney(payload);

      console.log('result=?result?result', result);
    } catch (err) {
      console.log('hello');
    }
  };

  const [textInOtpModal, setTextInOtpModal] = useState('');
  const handleOtpComplete = async (otp: string) => {
    setIsLoading(true);
    const payload = {
      nationalId: createAccount?.nationalId,
      mobileNumber: createAccount?.mobileNumber,
      deviceId: createAccount?.deviceId,
      otp: otp,
      transactionId: createAccount?.TransactionID,
      platForm: 'iOS',
      routingKey: 'signUp',
    };
    try {
      const response = await api.verifyOTP(payload);
      const resJson = response.data;

      setIsLoading(false);
      setOtpVerificationModel(false); // Close OTP modal

      navigation.navigate('SetPassword');
    } catch (error) {
      console.log('through create account');
      console.log(t('otp.incorrectOTP'), error?.response?.data?.statusMsg);
      if (error?.response?.data?.statusMsg === 'MISMATCH_OTP') {
        console.log('MISMATCH OTP IN CREATE ACCOUNT');
        setTextInOtpModal(t('otp.incorrectOTP'));
        setShowState(true);
        showToast(t('otp.incorrectOTP'), 'error');
        otpRef.current?.clear();
      } else if (error?.response?.data?.statusMsg === 'ALREADY_USED') {
        setTextInOtpModal(t('create-account.otpTimeLimit'));
        showToast(t('create-account.otpTimeLimit'), 'error');
        setShowState(true);
        otpRef.current?.clear();
      } else if (error?.response?.data?.statusMsg === 'ACCOUNT_LOCKED') {
        otpRef.current?.clear();
        showToast(t('otp.OTPLimit'), 'error');
        await AsyncStorage.multiRemove(['nationalId', 'userdetails']);
        setOtpVerificationModel(false);
        setVerificationModel(false);
      }
    } finally {
      setIsLoading(false);
    }
  };
  const closeNafathModal = () => {
    setVerificationModel(false);
  };

  useEffect(() => {
    getResumeJourney();
  }, []);
  const { isRtl, dir } = useCurrentLang();
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', position: 'relative' }}>
      {isLoading && <CustomLoader />}
      <HeaderImage />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ height: '100%' }}>
          <UnAuthHeader
            ScreenName={'SignIn'}
            title={t('create-account.title')}
            isBack
            languageOnPress={() => setIsLanguageModal(!isLanguageModal)}
          />
          <View
            style={[
              globalStyle.innerPadding,
              {
                flex: 1,
                justifyContent: 'space-between',
                marginVertical: 20,
              },
            ]}
          >
            <View>
              <CustomInput
                name="nationalId"
                control={control}
                maxLength={10}
                label={t('create-account.nationalId')}
                valueType={INPUT_TYPE.ID}
              />
              <CustomInput
                name="mobileNo"
                control={control}
                maxLength={9}
                placeholder={t('create-account.mobilePlaceholder')}
                valueType={INPUT_TYPE.MOBILE}
                isRightIcon={
                  <CustomText h12 h12Style={{ color: '#999999' }}>
                    {' '}
                    +966{' '}
                  </CustomText>
                }
              />
              <CustomDatePicker
                name="dateofBirth"
                control={control}
                label={t('create-account.DateofBirth')}
                disabled={false}
                displayValue={
                  selectedCalendarType === 'Hijri'
                    ? hijriDisplayDate
                    : undefined
                }
                disableIcon={false}
                onPress={handleDatePickerPress}
                isVisible={showGregorianPicker}
                setIsVisible={setShowGregorianPicker}
                error={errors.dateofBirth?.message}
              />
              <Spacing height={DimensionConstants.twenty} />
              <CustomCheckbox
                name="acceptTerms"
                control={control}
                label={
                  <CustomText h12 h12Style={{ color: theme?.termText }}>
                    {t('create-account.acceptTerms1')}{' '}
                    <CustomText
                      onPress={() =>
                        navigation.navigate('TermsAndConditions', {
                          title: t('create-account.termsTitle'),
                          key: 'termsTitle',
                        })
                      }
                      style={{
                        textDecorationLine: 'underline',
                        color: '#F1A100',
                      }}
                    >
                      {t('create-account.terms')}
                    </CustomText>
                    .
                    {isRtl !== 'ar' ? (
                      <>
                        {' '}
                        {t('create-account.acceptTerms2')}{' '}
                        <CustomText
                          h12
                          h12Style={{
                            textDecorationLine: 'underline',
                            color: '#F1A100',
                          }}
                          onPress={() =>
                            navigation.navigate('TermsAndConditions', {
                              title: t('create-account.privacyTitle'),
                              key: 'privacyTitle',
                            })
                          }
                        >
                          {t('create-account.privacy')}
                        </CustomText>
                        .
                      </>
                    ) : (
                      <CustomText h12 h12Style={{ color: theme?.termText }}>
                        {t('create-account.privacyArabic1')}
                        <CustomText
                          h12
                          h12Style={{
                            textDecorationLine: 'underline',
                            color: '#F1A100', // yellow
                          }}
                          onPress={() =>
                            navigation.navigate('TermsAndConditions', {
                              title: t('create-account.privacyTitle'),
                              key: 'privacyTitle',
                            })
                          }
                        >
                          {' '}
                          {/* إشعار الخصوصية */}
                          {t('create-account.privacyArabic2')}
                        </CustomText>
                        {/* الخاص بنا. */}
                        {t('create-account.privacyArabic3')}
                      </CustomText>
                    )}
                  </CustomText>
                }
                rules={{ required: t('create-account.termsRequired') }}
              />

              <Spacing height={DimensionConstants.twenty} />
              <CustomCheckbox
                name="agreement"
                control={control}
                label={t('create-account.agreement')}
                rules={{ required: t('create-account.agreementRequired') }}
              />
              <Spacing height={DimensionConstants.twenty} />
            </View>
            <View>
              <CustomButton
                disabled={
                  !isValid ||
                  !isMobileValid ||
                  !watch('agreement') ||
                  !watch('acceptTerms')
                }
                title={t('RegisterAccount.createAccount')}
                onPress={handleSubmit(handleContinueBtnPress)}
                icon={
                  <RightSideArrow
                    color={
                      !isValid ||
                      !isMobileValid ||
                      !watch('agreement') ||
                      !watch('acceptTerms')
                        ? '#6B5121'
                        : theme?.whiteColor
                    }
                  />
                }
              />

              <TouchableOpacity
                onPress={() => navigation?.navigate('SignIn')}
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: DimensionConstants?.fifteen,
                }}
              >
                <View style={globalStyle.row}>
                  <CustomText>
                    {' '}
                    {t('create-account.alreadyHaveAccount')}{' '}
                  </CustomText>
                  <CustomText
                    h15
                    color={theme?.primaryColor}
                    h15Style={{ fontWeight: '600' }}
                  >
                    {t('create-account.signIn')}
                  </CustomText>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>

      <BottomSheetModal
        visible={verificationModel}
        onClose={closeNafathModal}
        height={440}
        isLoaderEnable={isLoading}
      >
        <NafathVerifyScreen
          onComplete={handleNafthVerification}
          setActiveStatusModal={setActiveStatusModal}
          setOtpVerificationModel={setOtpVerificationModel}
          onCloseNafathModal={closeNafathModal}
        />
      </BottomSheetModal>

      <BottomSheetModal
        visible={otpVerificationModel}
        onClose={() => setOtpVerificationModel(false)}
        height={Platform.OS == 'ios' ? 660 : 440}
        isLoaderEnable={isLoading}
      >
        <OTPComponent
          textInOtpModal={textInOtpModal}
          showState={showState}
          setShowState={setShowState}
          ref={otpRef}
          onComplete={handleOtpComplete}
          title={t('create-account.otpTitle')}
          subTitle={t('create-account.otpSubTitle')}
          showError={showError}
        />
      </BottomSheetModal>

      <BottomSheetModal
        visible={isNaN(activeStatusModal)}
        onClose={() => setActiveStatusModal(null)}
        height={380}
        isLoaderEnable={isLoading}
      >
        <RegisterModalStatus
          verificationCode={activeStatusModal}
          onClose={() => setActiveStatusModal(null)}
        />
      </BottomSheetModal>

      <BottomSheetModal
        visible={calendarModalVisible}
        onClose={() => setCalendarModalVisible(false)}
        height={300}
      >
        <View style={{ padding: DimensionConstants.twenty }}>
          <CustomText
            h18
            h18Style={{
              textAlign: 'center',
              fontWeight: 'bold',
              marginBottom: DimensionConstants.twenty,
              color: 'black',
            }}
          >
            {t('create-account.SelectCalendar')}
          </CustomText>
          <View>
            {['Gregorian', 'Hijri'].map(calendar => (
              <TouchableOpacity
                key={calendar}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingVertical: DimensionConstants.fifteen,
                  borderBottomWidth: 1,
                  borderBottomColor: '#eee',
                }}
                onPress={() =>
                  setSelectedCalendar(calendar as 'Gregorian' | 'Hijri')
                }
              >
                <CustomText>{calendar}</CustomText>
                {selectedCalendar === calendar && (
                  <TickIcon
                    color="#FF9900"
                    width={DimensionConstants.sixteen}
                    height={DimensionConstants.fourteen}
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
          <CustomButton
            style={{ marginTop: DimensionConstants.twenty }}
            title={t('otp.Savepreferenceandchoosedate')}
            onPress={() => {
              setCalendarModalVisible(false);
              if (selectedCalendar === 'Gregorian') {
                setShowGregorianPicker(true);
              } else {
                setShowHijriPicker(true);
                setShowGregorianPicker(false);
              }
            }}
          />
        </View>
      </BottomSheetModal>

      <LanguageSelectorModal
        isVisible={isLanguageModal}
        onClose={() => setIsLanguageModal(false)}
        onSelectLanguage={lang => {
          console.log('Selected language:', lang);
          // You can call i18n.changeLanguage(lang) here
        }}
      />

      {/* Hijri DatePicker with updated handler */}
      {showHijriPicker && (
        <>
          {/* Semi-transparent backdrop overlay */}
          <TouchableWithoutFeedback onPress={() => setShowHijriPicker(false)}>
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: '#00000088', // Semi-transparent black
                zIndex: 9,
                flex: 1,
              }}
            />
          </TouchableWithoutFeedback>

          {/* Hijri Date Picker Container */}
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: DimensionConstants.sixteen,
              zIndex: 9,
              height: DimensionConstants.fourFifty,
            }}
          >
            <HijriDatePicker
              onConfirm={handleHijriDateConfirm}
              onCancel={() => setShowHijriPicker(false)}
              initialHijriDate={selectedHijriDate}
            />
          </View>
        </>
      )}
    </View>
  );
};

export default CreateAccount;
