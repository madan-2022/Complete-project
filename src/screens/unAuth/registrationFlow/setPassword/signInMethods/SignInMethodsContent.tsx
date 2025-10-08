import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Switch, Alert } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../../navigation/types';
import CustomText from '../../../../../components/CustomText/CustomText';
import Spacing from '../../../../../components/Spacing';
import styles from './css/SignInMethodsContentCss';
import { ColorConstants } from '../../../../../constants/ColorConstants';
import CustomButton from '../../../../../components/CustomButton';
import Right from '../../../../../assets/icons/Right';
import BioLogo from '../../../../../assets/images/BioLogo';
import { RootState } from '../../../../../redux/Store';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import registerService from '../../registerService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'OTPScreen'
>;
interface SignInMethodsContentProps {
  maskedNumber: string;
  onClose: () => void; // required function
  setShowSignInMethodModal: any;
}

const SignInMethodsContent: React.FC<SignInMethodsContentProps> = ({
  maskedNumber,
  onClose,
  setShowSignInMethodModal,
}) => {
  const { t } = useTranslation();
  const theme = useSelector((state: RootState) => state.theme.theme);
  console.log(onClose, '===>');
  const [nationalId, setNationalId] = useState({
    nationalId: '',
    mpinEnabled: false,
    biometricEnabled: false,
  });

  const [isEnabled, setIsEnabled] = useState(
    nationalId?.
biometricEnabled
 ? true : false,
  );


  const fetchPreferences = async () => {
    try {
      const id = await AsyncStorage.getItem('nationalId');
      const result = await registerService.getPreferences(Number(id));
      console.log(result, 'retertretretretrte');
      setNationalId(result?.data);
      setIsEnabled(result?.data?.biometricEnabled)
    } catch (err) {
      console.log('Preference fetch error:', err?.response);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchPreferences();
    }, []), // dependencies go here if needed
  );


  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const navigation = useNavigation<NavigationProp>();
  const registerData = useSelector((state: RootState) => state.registration);

  const { createAccount } = registerData;

  const handleBiometric = async () => {
    const payload = {
      transactionId: createAccount?.TransactionID,
      nationalId: createAccount?.nationalId,
      phoneNumber: createAccount?.mobileNumber,
      deviceId: createAccount?.deviceId,
    };

    try {
      const result = await registerService.generateOtp(payload);
      navigation.navigate('OTPScreen', {
        from: 'biometric',
        maskedNo: maskedNumber,
      });

      console.log('result', result);
    } catch (err) {
      console.log('Nafath error:', err);
    }
  };

  const handlePasscode = async () => {
    const deviceId = await DeviceInfo.getUniqueId();

    const userData = await AsyncStorage.getItem('userdetails');

    const updatedUser = await JSON.parse(userData);
    const payload = {
      transactionId: updatedUser?.transactionId,
      nationalId: updatedUser?.national_ID,
      phoneNumber: updatedUser?.contactNo,
      deviceId: deviceId,
    };
    console.log(createAccount);
    console.log(payload, 'djkfjkfjkfjkjfkf');
    try {
      const result = await registerService.generateOtp(payload);
      console.log('amammamamamam');
      setShowSignInMethodModal(false);
      setTimeout(() => {
        navigation.navigate('OTPScreen', {
          from: 'passcode',
          maskedNo: maskedNumber,
        });
      }, 600);

      console.log('result', result);
    } catch (err) {
      console.log('Nafath error:', err);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', position: 'relative' }}>
      <View style={{ height: '100%', alignItems: 'center', marginTop: 10 }}>
        <BioLogo />

        <CustomText
          color={ColorConstants.black}
          style={{ fontWeight: 'bold' }}
          h22
        >
          {t('signinMethods.title')}
        </CustomText>

        <Spacing height={DimensionConstants.eight} />
        <CustomText
          h14
          h14Style={{ textAlign: 'center', lineHeight: 20 }}
          color={theme?.termText}
        >
          {t('signinMethods.description')}
        </CustomText>

        <Spacing height={DimensionConstants.thirty} />

        <TouchableOpacity
          activeOpacity={1}
          style={styles.optionButton}
          onPress={handleBiometric}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <CustomText h15 fontWeight={'600'} h15Style={styles.optionText}>
              {t('signinMethods.useBiometric')}
            </CustomText>
            <Switch
              trackColor={{ false: '#767577', true: '#f99b23' }}
              thumbColor="#ffffff"
              ios_backgroundColor="#3e3e3e"
              onValueChange={handleBiometric}
              value={isEnabled}
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={1}
          style={styles.optionButton}
          onPress={handlePasscode}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <View>
              <CustomText
                h15
                fontWeight={'600'}
                style={[styles.optionText, { marginVertical: 3 }]}
              >
                {t('signinMethods.setPasscode')}
              </CustomText>
              {nationalId?.mpinEnabled && <Text>*******</Text>}
            </View>
            <Right />
          </View>
        </TouchableOpacity>

        <CustomButton
          title={t('signinMethods.done')}
          onPress={onClose}
          style={{
            width: DimensionConstants.threeHundredEleven,
            height: DimensionConstants.fiftyTwo,
          }}
        />
        <Spacing height={DimensionConstants.eight} />
        <CustomButton
          tranparent
          textColor={theme?.darkText}
          title={t('signinMethods.skip')}
          onPress={onClose}
          style={{
            width: DimensionConstants.threeHundredEleven,
            height: DimensionConstants.fiftyTwo,
            backgroundColor: ColorConstants.lightwhite,
          }}
        />
        <Spacing height={DimensionConstants.eight} />
      </View>
    </View>
  );
};

export default SignInMethodsContent;
