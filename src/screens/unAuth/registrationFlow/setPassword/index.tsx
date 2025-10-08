import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import DeviceInfo from 'react-native-device-info';
import { RootState } from '../../../../redux/Store';
import CustomButton from '../../../../components/CustomButton';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import CustomText from '../../../../components/CustomText';
import Spacing from '../../../../components/Spacing';
import HeaderImage from '../../../../components/HeaderImage';
import CustomPassword from '../../../../components/customPassword';
import registerStyle from '../registerStyle';
import DufaaLogo from '../../../../assets/icons/DufaaLogo';
import RightIcon from '../../../../assets/icons/RightIcon';
import { ColorConstants } from '../../../../constants/ColorConstants';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigation/types';
import globalStyle from '../../../../components/globalStyle';
import {
  newpasswordValidation,
  passwordValidation,
  rePasswordValidation,
} from '../../../../utils/Validations';
import registerService from '../registerService';
import BottomSheetModal from '../../../../components/bottomSheetModal';
import SignInMethodsContent from './signInMethods/SignInMethodsContent';
import forgetServices from '../../forgotPassword/forgetServices';
import CustomLoader from '../../../../components/CustomLoader';
import RightSideArrow from '../../../../assets/icons/RightSideArrow';
import UnAuthHeader from '../unAuthHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { showToast } from '../../../../utils/utils';
import { ImageConstants } from '../../../../constants/ImageConstants';
import RegisterModalStatus from '../registerModalStatus';
import LogoIcon from '../../../../assets/icons/LogoIcon';
import LanguageSelectorModal from '../../createAccount/LanguageSelectModal';

const SetPassword: React.FC = () => {
  const [maskedNumber, setMaskedNumber] = useState('');

  const [activeStatusModal, setActiveStatusModal] = useState<
    null | 'CUSTOMER_ALREADY_EXISTED'
  >(null);

  const [cifCreatedStatus, setCifCreatedStatus] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const route = useRoute<RouteProp<RootStackParamList, 'SetPassword'>>();
  const { title } = route.params ?? {};
  const [isLanguageModal, setIsLanguageModal] = useState(false);

  const [showSignInMethodModal, setShowSignInMethodModal] = useState(false);
  const registerData = useSelector((state: RootState) => state.registration);
  const { t } = useTranslation();
  const theme = useSelector((state: RootState) => state.theme.theme);
  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignIn'>;
  const navigation = useNavigation<NavigationProp>();

  const schema = Yup.object().shape({
    password: passwordValidation(t),
    newPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], t('validation.Passwordsdonotmatch'))
      .required(t('validation.error-message.newpasswordReqText')),
  });

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: '',
      newPassword: '',
    },
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  type PasswordValidation = {
    hasMinLength: boolean;
    hasUppercase: boolean;
    hasLowercase: boolean;
    hasNumber: boolean;
    hasSpecialChar: boolean;
  };

  const validatePasswordRules = (password: string): PasswordValidation => {
    return {
      hasMinLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[!&@#]/.test(password),
    };
  };

  const watchPassword = watch('password');
  const rules = validatePasswordRules(watchPassword);

  const renderRule = (valid: boolean, text: string) => (
    <CustomText
      h12
      style={[registerStyle.rule, { color: valid ? 'green' : '#808080' }]}
    >
      <RightIcon color={valid ? 'green' : '#808080'} height={12} width={14} />{' '}
      {text}
    </CustomText>
  );

  const watchConfirmPassword = watch('newPassword');
  const allRulesValid = Object.values(rules).every(Boolean);
  const passwordsMatch =
    watchPassword &&
    watchConfirmPassword &&
    watchPassword === watchConfirmPassword;
  const shouldDisable = !(allRulesValid && passwordsMatch);

  const handleContinueBtnPress = async (data: any) => {
    setIsLoading(true);

    const payload: any = {
      nationalId: registerData?.createAccount?.nationalId,
      password: data?.password,
      routingKey: 'signup',
      transactionId: registerData?.createAccount?.TransactionID,
    };

    if (title) {
      payload['otp'] = registerData?.otp || '1234';
    }

    console.log('payload', payload);

    try {
      let result;
      if (title) {
        result = await forgetServices.forgetPassword(payload);
        navigation.navigate('CustomResponseScreen', {
          ImageShow: ImageConstants.SuccessResponseImage,
          heading: 'Password \nsuccessfully reset',
          btnText: t("create-account.signIn"),
          urlTo: 'SignIn',
          title: t('create-account.Forgetpassword'),
        });
      } else {
        console.log("CIF Payload", payload)
        result = await registerService.registerPassword(payload);
        console.log("CIF Payload", result)

        await AsyncStorage.setItem(
          'nationalId',
          registerData?.createAccount?.nationalId,
        );

        // await AsyncStorage.setItem(
        //   'userdetails',
        //   JSON.stringify(result?.data?.data),
        // );

        setMaskedNumber(result?.data?.data?.maskedNo);
        setCifCreatedStatus(true);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);

      const updateStatus = error?.response?.data?.statusMsg;
      const errorMsg =
        error?.response?.data?.message ||
        t('common.something');

      if (updateStatus === 'CUSTOMER_ALREADY_EXISTED') {
        setActiveStatusModal(updateStatus);
      } else {
        showToast(errorMsg, 'error');
      }
    } finally {
      setIsLoading(false);
    }
  };


    const [nationalId, setNationalId] = useState({
      nationalId: '',
      mpinEnabled: false,
      biometricEnabled: false,
    });

      const fetchPreferences = async () => {
    try {
      const id = await AsyncStorage.getItem('nationalId');
      const result = await registerService.getPreferences(Number(id));
      console.log(result, 'retertretretretrte');
      setNationalId(result?.data);
    } catch (err) {
      console.log('Preference fetch error:', err?.response);
    }
  };


  useEffect(()=>{
     fetchPreferences();
  },[])


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <HeaderImage />
      <UnAuthHeader title={title} isBack queryNot={false}
                  languageOnPress={() => setIsLanguageModal(!isLanguageModal)}
 />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
        >
          <ScrollView
            contentContainerStyle={{ paddingBottom: 32 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={[globalStyle.innerPadding, { marginTop: 10 }]}>
              <View style={{ alignItems: 'center' }}>
                <DufaaLogo width={110} height={110} />
              </View>

              <Spacing height={DimensionConstants.twentyFive} />

              <CustomText
                h18
                h18Style={{
                  textAlign: 'center',
                  color: theme?.darkText,
                  fontWeight: '500',
                }}
              >
                {title
                  ? t('set-password.setNewPassword')
                  : t('set-password.setAccountCredentials')}
              </CustomText>

              <Spacing height={DimensionConstants.five} />

              {!title && (
                <CustomText
                  h14
                  h14Style={{ textAlign: 'center', color: '#B8B8B8' }}
                >
                  {t('set-password.idNumber')}:{' '}
                  {registerData?.createAccount?.nationalId}
                </CustomText>
              )}

              <Spacing height={DimensionConstants.twentyFive} />

              <CustomPassword
                name="password"
                control={control}
                label={t('set-password.password')}
              />

              <View style={registerStyle.ruleGrid}>
                {renderRule(
                  rules.hasMinLength,
                  t('set-password.ruleMinLength'),
                )}
                {renderRule(
                  rules.hasUppercase,
                  t('set-password.ruleUppercase'),
                )}
                {renderRule(
                  rules.hasLowercase,
                  t('set-password.ruleLowercase'),
                )}
                {renderRule(rules.hasNumber, t('set-password.ruleNumber'))}
                {renderRule(
                  rules.hasSpecialChar,
                  t('set-password.ruleSpecial'),
                )}
              </View>

              <CustomPassword
                name="newPassword"
                control={control}
                label={t('set-password.confirmPassword')}
              />

              <Spacing height={DimensionConstants.ten} />

              <CustomButton
                title={t('set-password.continue')}
                onPress={handleSubmit(handleContinueBtnPress)}
                disabled={shouldDisable}
                icon={
                  <RightSideArrow
                    color={shouldDisable ? '#6B5121' : theme?.whiteColor}
                  />
                }
              />
              <BottomSheetModal
                visible={showSignInMethodModal}
                onClose={() => setShowSignInMethodModal(false)}
                height={DimensionConstants.fiveHundred}
              >
                <SignInMethodsContent
                  onClose={() => {
                    setShowSignInMethodModal(false);
                    setTimeout(() => {
                      if(nationalId?.mpinEnabled){
                      navigation.navigate('MpinLogin');
                      }
                      else{
                      navigation.navigate('SignIn');
                      }
                    }, 600);
                  }}
                  setShowSignInMethodModal={setShowSignInMethodModal}
                  maskedNumber={maskedNumber}
                />
              </BottomSheetModal>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
      <LanguageSelectorModal
        isVisible={isLanguageModal}
        onClose={() => setIsLanguageModal(false)}
        onSelectLanguage={lang => {
          console.log('Selected language:', lang);
          // You can call i18n.changeLanguage(lang) here
        }}
      />
      {isLoading && <CustomLoader />}

      <BottomSheetModal
        visible={cifCreatedStatus}
        onClose={() => setCifCreatedStatus(false)}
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
            {t('create-account.YourCIFcreatedsuccessfully')}
          </CustomText>
        </View>
        <View style={{ flex: 1 }} />
        <CustomButton
          title={t('RegisterAccount.Continue')}
          style={{
            backgroundColor: ColorConstants.black,
            marginHorizontal: DimensionConstants.fifteen,
            marginBottom: DimensionConstants.five,
          }}
          onPress={() => {
            setCifCreatedStatus(false);
            setTimeout(() => {
              navigation.navigate('SignIn')
            }, 600);
          }}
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
    </SafeAreaView>
  );
};

export default SetPassword;
