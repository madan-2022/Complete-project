import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import DeviceInfo from 'react-native-device-info';
import {
  View,
  StyleSheet,
  ScrollView,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  TouchableWithoutFeedback,
} from 'react-native';

import { RootState } from '../../../redux/Store';
import CustomButton from '../../../components/CustomButton';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import CustomInput, { INPUT_TYPE } from '../../../components/customInput';
import CustomText from '../../../components/CustomText';
import Spacing from '../../../components/Spacing';
import { idNumberValidation } from '../../../utils/Validations';
import { useNavigation } from '@react-navigation/native';
import DufaaLogo from '../../../assets/icons/DufaaLogo';
import HeaderImage from '../../../components/HeaderImage';
import { setCreataRegistration } from '../registrationFlow/registrationSlice';
import registerService from '../registrationFlow/registerService';
import forgetServices from './forgetServices';
import { generateTransactionId, showToast } from '../../../utils/utils';
import CustomLoader from '../../../components/CustomLoader';
import UnAuthHeader from '../registrationFlow/unAuthHeader';
import LanguageSelectorModal from '../createAccount/LanguageSelectModal';

const PasswordReset: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const theme = useSelector((state: RootState) => state.theme.theme);
  const forgetData = useSelector(
    (state: RootState) => state.registration.createAccount,
  );
  const keyboardOffset = Platform.OS === 'ios' ? 100 : 0;

  const schema = Yup.object().shape({
    nationalId: idNumberValidation(t),
  });

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [isLanguageModal, setIsLanguageModal] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: {
      nationalId: '',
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
      transactionId: generateTransactionId(10).toString(),
    };

    try {
      const result = await forgetServices.initNationId(payload);
      const response = result?.data;
      console.log(response);
      const uploadedPayload = {
        ...forgetData,
        nationalId: data.nationalId,
        deviceId,
        mobileNumber: response.contactNo,
        TransactionID: payload.transactionId,
      };

      dispatch(setCreataRegistration(uploadedPayload));
      await handleGenerateOtp(uploadedPayload);

      navigation.navigate('ResetPasswordOTPScreen', {
        title: t('password-reset.resetPassword'),
        maskedNo: response.maskedNo,
        type: 'forgetPassword',
      });
    } catch (error) {
      if (error?.response?.data?.message === 'USER_NOT_FOUND') {
        showToast(t('error-message.NationalIdIsNotRegistered'), 'error');

        setTimeout(() => {
          navigation.navigate('createAccount');
        }, 300);
      } else if (
        error?.response?.data?.message === 'NATIONAL_ID_NOT_REGISTER'
      ) {
        showToast(t('error-message.NationalIdIsNotRegistered'), 'error');

        setTimeout(() => {
          navigation.navigate('createAccount');
        }, 300);
      } else if (error?.response?.data?.message === 'ACCOUNT_LOCK') {
        showToast(t('error-message.Youhavebeenblocked'), 'error');

        setTimeout(() => {
          navigation.navigate('SignIn');
        }, 300);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      {isLoading && <CustomLoader />}
      <HeaderImage />
      <UnAuthHeader
        queryNot={false}
        title={t('password-reset.resetPassword')}
        isBack
        languageOnPress={() => setIsLanguageModal(!isLanguageModal)}
      />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={keyboardOffset}
        >
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Spacing height={30} />
            <View style={{ alignItems: 'center' }}>
              <DufaaLogo width={110} height={110} />
            </View>

            <Spacing height={DimensionConstants.thirty} />

            <CustomText h18 h18Style={styles.title}>
              {t('password-reset.enterId')}
            </CustomText>
            <Spacing height={DimensionConstants.ten} />
            <CustomText h15 color={theme?.lightText} style={styles.subtitle}>
              {t('password-reset.subtitle')}
            </CustomText>

            <Spacing height={DimensionConstants.twenty} />
            <CustomInput
              label={t('password-reset.idLabel')}
              name="nationalId"
              control={control}
              maxLength={15}
              valueType={INPUT_TYPE.ID}
            />
            <Spacing height={DimensionConstants.twenty} />
          </ScrollView>

          <View style={{ alignItems: 'center', paddingVertical: 20 }}>
            <CustomButton
              style={{ width: 300 }}
              title={t('password-reset.continue')}
              onPress={handleSubmit(handleContinueBtnPress)}
              disabled={!isValid}
            />
          </View>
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
    </SafeAreaView>
  );
};

export default PasswordReset;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    paddingHorizontal: 24,
    paddingBottom: 140,
  },
  title: {
    textAlign: 'center',
    color: '#000',
    fontWeight: '700',
  },
  subtitle: {
    textAlign: 'center',
  },
});
