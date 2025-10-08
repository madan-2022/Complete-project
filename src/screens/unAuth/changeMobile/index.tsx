import React, { useEffect, useState } from 'react';
import { Text, View, ScrollView } from 'react-native';
import DufaaLogo from '../../../assets/images/dufaaLogo';
import Spacing from '../../../components/Spacing';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import CustomText from '../../../components/CustomText';
import CustomInput, { INPUT_TYPE } from '../../../components/customInput';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomButton from '../../../components/CustomButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import HeaderImage from '../../../components/HeaderImage';
import {
  idNumberValidation,
  phoneValidation,
} from '../../../utils/Validations';
import { useTranslation } from 'react-i18next';
import registerService from '../registrationFlow/registerService';
import { generateTransactionId, showToast } from '../../../utils/utils';
import CustomLoader from '../../../components/CustomLoader';
import UnAuthHeader from '../registrationFlow/unAuthHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ChangeMobile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation();
  const schema = Yup.object().shape({
    nationalId: idNumberValidation(t),
    mobileNo: phoneValidation(t),
  });

  const route = useRoute();
  const { type } = route.params;
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nationalId: '',
      mobileNo: '',
    },
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const navigation = useNavigation();
const handleVerifyTahakuf = async arg => {
  const payload = {
    personId: arg?.personId,
    mobile: arg?.mobile,
  };

  try {
    console.log('here')
    const result = await registerService.verifyTahakuf(payload);
    const response = result?.data?.data?.response?.owner;
    console.log(result?.data)
    console.log("Response is valid and false:", response)
    return { taukufSucess: response === true, blocked: false };
  } catch (err) {

    console.log("Issue here", err?.response?.data?.data?.statusMessage)
    const status = err?.response?.data?.data?.statusMessage;

    if (status === 'ACCOUNT_LOCK') {
      return { blocked: true, taukufSucess: false };
    }

    return { taukufSucess: false, blocked: false };
  }
};
const handleSubmitDetails = async data => {
  setIsLoading(true);

  const payload = {
    nationalId: data.nationalId,
    transactionId: generateTransactionId(10).toString(),
    newMobile: '966' + data.mobileNo,
    otp: '1234',
  };

  const payload1 = {
    personId: data?.nationalId,
    mobile: '966' + data?.mobileNo,
  };

  try {
    const { blocked, taukufSucess } = await handleVerifyTahakuf(payload1);

    if (blocked) {
      showToast(t('error-message.Youhavebeenblocked'), 'error');
      await AsyncStorage.multiRemove(['nationalId', 'userdetails']);
      navigation.navigate('createAccount');
      return;
    }

    if (!taukufSucess) {
      showToast(t('error-message.ThismobilenumberNotVerifyTahaquq'), 'error');
      return;
    }

    // If passed both checks, proceed with update
    const result = await registerService.updateMobile(payload);

    navigation.navigate('ResetPasswordOTPScreen', {
      title: t('change-mobile.changeMobile'),
      type: 'changeMobile',
      maskedNo: result?.data?.maskedNo,
      originForm: type,
    });
  } catch (error) {
    const errorMsg =
      error?.response?.data?.message ||
      t('Common.something');
    showToast(errorMsg, 'error');
  } finally {
    setIsLoading(false);
  }
};



let [name,setName]=useState('')
useEffect(() => {
  const fetchUserDetails = async () => {
    try {
      let s:any = await AsyncStorage.getItem('nationalIdResume');
setValue('nationalId',s)
setName(s)
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

  fetchUserDetails();
}, []);



  return (
    <View style={{ flex: 1, backgroundColor: '#fff', position: 'relative' }}>
      {isLoading && <CustomLoader />}
      <HeaderImage />
      <UnAuthHeader
        title={t('change-mobile.changeMobile')}
        queryNot={false}
        isBack
      />

      <View style={{ flex: 1, marginHorizontal: DimensionConstants.twenty }}>
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 30 }}
          >
            <Spacing height={DimensionConstants.sixtyNine} />
            <View style={{ alignItems: 'center' }}>
              <DufaaLogo
                height={DimensionConstants.oneHundredFifty}
                width={DimensionConstants.oneHundredFifty}
              />
            </View>

            <CustomText
              h18
              style={{
                textAlign: 'center',
                color: 'black',
                fontWeight: '700',
              }}
            >
              {t('change-mobile.details')}
            </CustomText>

            <Spacing height={DimensionConstants.ten} />

            <CustomInput
            disabled={name?true:false}
              name="nationalId"
              control={control}
              maxLength={15}
              label="ID number"
              valueType={INPUT_TYPE.ID}
            />
            <CustomInput
              name="mobileNo"
              control={control}
              maxLength={15}
              placeholder={t('change-mobile.Newmobilenumber')}
              valueType={INPUT_TYPE.MOBILE}
              isRightIcon={
                <CustomText h12 h12Style={{ color: '#999999' }}>
                  +966
                </CustomText>
              }
            />

            <Spacing height={DimensionConstants.twenty} />
          </ScrollView>

          <CustomButton
            onPress={handleSubmit(handleSubmitDetails)}
            title={t("RegisterAccount.Continue")}
            style={{ width: '100%' }}
          />
          <Spacing height={DimensionConstants.twenty} />
        </View>
      </View>
    </View>
  );
};

export default ChangeMobile;
