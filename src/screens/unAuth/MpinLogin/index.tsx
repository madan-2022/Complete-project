import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import LinearGradient from 'react-native-linear-gradient';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import CustomText from '../../../components/CustomText';
import { ImageConstants } from '../../../constants/ImageConstants';
import Spacing from '../../../components/Spacing';
import { ColorConstants } from '../../../constants/ColorConstants';
import ReactNativeBiometrics from 'react-native-biometrics';
import api from '../registrationFlow/registerService';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import UnAuthHeader from '../registrationFlow/unAuthHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import DufaaLogo from '../../../assets/icons/DufaaLogo';
import { generateTransactionId, showToast } from '../../../utils/utils';
import DeviceInfo from 'react-native-device-info';
import { setCreataRegistration } from '../registrationFlow/registrationSlice';
import registerService from '../registrationFlow/registerService';
import BottomSheetModal from '../../../components/bottomSheetModal';
import RegisterModalStatus from '../registrationFlow/registerModalStatus';

const MpinScreen = () => {
  const { t } = useTranslation();
  const [personalData, setPersonalData] = useState({});
  const [pin, setPin] = useState('');
  const [showBlur, setShowBlur] = useState(false); // Simulated blur flag

  type ThemeType = typeof ColorConstants;
  const rnBiometrics = new ReactNativeBiometrics();
  const navigation = useNavigation();
  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;
  const [activeStatusModal, setActiveStatusModal] = useState<
    null | 'incorrect_credentials' | 'DEVICE_NOT_REGISTERED'
  >(null);

  const theme = useSelector(
    (state: RootState) => state.theme.theme,
  ) as ThemeType;
  const styles = createStyles(theme);

  const handleKeyPress = (digit: string) => {
    if (pin.length < 6) {
      setPin(prev => prev + digit);
    }
  };

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleFaceId = async () => {
    try {
      setShowBlur(true);
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();

      if (available && biometryType) {
        await handleBiometricVerification();
      } else {
        Alert.alert('No Biometric found');
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        `An error occurred while checking biometrics: ${error.message}`,
      );
    } finally {
      setShowBlur(false);
    }
  };

  const handleBiometricVerification = async () => {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: 'Confirm your identity',
      });

      if (success) {
        Alert.alert('Success', 'Biometric authentication succeeded');
      } else {
        Alert.alert('Cancelled', 'User cancelled the biometric prompt');
      }
    } catch (error: any) {
      Alert.alert('Error', `An error occurred: ${error.message}`);
    }
  };

  const renderPinDots = () => (
    <View style={styles.dotsContainer}>
      {[...Array(6)].map((_, i) => {
        const isFilled = i < pin.length;
        return (
          <View key={i} style={styles.dotWrapper}>
            {isFilled ? (
              <LinearGradient
                colors={['#F8B237', '#D71F34']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.filledDot}
              />
            ) : (
              <View style={styles.emptyDot} />
            )}
          </View>
        );
      })}
    </View>
  );
const dispatch=useDispatch();
  const handleMPINComplete = async (otp: string) => {
    let s = await AsyncStorage.getItem('nationalId');
    let mobileno = await AsyncStorage.getItem('mobileno');
    const deviceId = await DeviceInfo.getUniqueId();

    const payload = {
      nationalId: s,
      mpin: pin,
      // mobileNumber: mobileno,
    };

    try {
      const response = await api.verifyPMIN(payload);
      const resJson = response.data;
      console.log(resJson, 'retrtertertertretretrterte');

      navigation.navigate('Dashboard');
    } catch (error) {
        console.log('error?.response?.data', error?.response?.data);
   
            const errorMsg =
              error?.response?.data?.message ||
              t('common.something');
         showToast(errorMsg, 'error');
            // const mobileNo = error?.response?.data?.data?.contact;
      
            // const getErrorCode = error?.response?.data?.message;
            // const payload = {
            //   mobileNo: mobileNo,
            //   nationalId: s,
            //   deviceId: deviceId,
            // };
      
            // if (
            //   getErrorCode === 'DEVICE_NOT_REGISTERED' ||
            //   getErrorCode === 'incorrect_credentials' ||
            //   getErrorCode === 'Invalid password'
            // ) {
            //   setActiveStatusModal(error?.response?.data?.message);
      
            //   if (getErrorCode === 'DEVICE_NOT_REGISTERED') {
            //     reRegisterDevice(payload);
            //   }
            // } else {
            //   showToast(errorMsg, 'error');
            // }
      
      console.error('OTP Verification Error:', error);
    }
  };
const forgetData = useSelector(
    (state: RootState) => state.registration.createAccount,
  );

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
        await handleGenerateOtp();
      } catch (err) {
        console.log('hello bhaii', err);
      }
    };

  const handleGenerateOtp = async () => {
    const payload = {
      transactionId: forgetData?.TransactionID,
      nationalId: forgetData?.nationalId,
      phoneNumber: forgetData?.mobileNumber,
      deviceId: forgetData?.deviceId,
    };
    try {
      const result = await registerService.generateOtp(payload);
      console.log('result', result);
    } catch (err) {
      console.log('Nafath error:', err);
    }
  };


  const numberKeys = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    'del',
    '0',
    '',
  ];

  useEffect(() => {
    if (pin.length === 6) {
      handleMPINComplete(pin);
    }
  }, [pin]);

  const getUserDetails = async () => {
    try {
      const userData = await AsyncStorage.getItem('userdetails');
      const updatedUser = await JSON.parse(userData);
      setPersonalData(updatedUser);
    } catch (err) {
      console.log('hello');
    }
  };

  const getGreeting = () => {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
      return t('Common.GoodMorning');
    } else if (currentHour < 17) {
      return t('Common.GoodAfternoon');
    } else {
      return t('Common.GoodEvening');
    }
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  const handleBiometricAuth = async () => {
    try {
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();
      if (available && biometryType) {
        const { success } = await rnBiometrics.simplePrompt({
          promptMessage: t('sign-in.biometricPrompt'),
        });
        if (success)
 navigation.navigate('Dashboard');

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
    try {
      const id = await AsyncStorage.getItem('nationalId');
      const result = await registerService.getPreferences(Number(id));
      if (result?.data?.biometricEnabled) {
        handleBiometricAuth();
      }
   

    } catch (err) {
      const errorMsg =
        err?.response?.data?.message ||
        'Something went wrong, please try again later';

      // showToast(errorMsg, 'error');

    }
  };


  useFocusEffect(
    useCallback(() => {
      fetchPreferences();
    }, []), // dependencies go here if needed
  );

  return (
    <View style={styles.container}>
      {showBlur && <View style={styles.blurOverlay} />}

      <UnAuthHeader showImage={true} isBack />

      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <DufaaLogo height={100} width={100}/>
        </View>
        <CustomText style={styles.greeting}>
          {' '}
          {getGreeting()},{' '}
          {personalData?.firstName + ' ' + personalData?.lastName}
        </CustomText>
        <Spacing height={DimensionConstants.forty} />
        <Text style={styles.subtext}>
          {t('bio-mpin.Enterdigitpascodesignin')}
        </Text>
        {renderPinDots()}
      </View>

      <View style={styles.numpad}>
        {numberKeys.map((key, index) => {
          if (key === '') {
            return (
              <TouchableOpacity
                key={index}
                style={styles.key}
                onPress={handleFaceId}
              >
                <Image
                  source={ImageConstants.faceId}
                  style={{
                    height: DimensionConstants.forty,
                    width: DimensionConstants.forty,
                  }}
                />
              </TouchableOpacity>
            );
          }
          if (key === 'del') {
            return (
              <TouchableOpacity
                key={index}
                style={styles.key}
                onPress={handleDelete}
              >
                <Text style={styles.keyText}>⌫</Text>
              </TouchableOpacity>
            );
          }
          return (
            <TouchableOpacity
              key={index}
              style={styles.key}
              onPress={() => handleKeyPress(key)}
            >
              <Text style={styles.keyText}>{key}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity onPress={()=>{navigation.navigate('SignIn')}}>
        <Text style={styles.footerText}>{t("bio-mpin.Cantsignin")}</Text>
      </TouchableOpacity>
            <BottomSheetModal
        // visible={true}
        visible={isNaN(activeStatusModal)}
        onClose={() => setActiveStatusModal(null)}
        height={440}
        isLoaderEnable={false}
      >
        <RegisterModalStatus
          verificationCode={activeStatusModal}
          onClose={() => setActiveStatusModal(null)}
        />
      </BottomSheetModal>
    </View>
  );
};

export default MpinScreen;

// Style function
const createStyles = (theme: typeof ColorConstants) =>
  StyleSheet.create({
    container: {
      flex: DimensionConstants.one,
      backgroundColor: theme.whiteColor,
      paddingHorizontal: DimensionConstants.thirty,
      justifyContent: 'space-between',
      paddingBottom: DimensionConstants.forty,
    },
    blurOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(255, 255, 255, 0.6)', // Light blur feel
      zIndex: 99,
    },
    logoContainer: {
      alignItems: 'center',
      marginTop: DimensionConstants.twenty,
    },
    logo: {
      height: DimensionConstants.sixty,
      width: DimensionConstants.oneHundredEighty,
      alignItems:"center"
    },
    greeting: {
      marginTop: DimensionConstants.twentyFive,
      fontSize: DimensionConstants.twentyTwo,
      fontWeight: '500',
      color: theme.black,
      textAlign:"center"
    },
    subtext: {
      marginTop: DimensionConstants.ten,
      color: theme.lightgray,
    },
    dotsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: DimensionConstants.twenty,
    },
    dotWrapper: {
      marginHorizontal: DimensionConstants.six,
    },
    filledDot: {
      width: DimensionConstants.sixteen,
      height: DimensionConstants.sixteen,
      borderRadius: DimensionConstants.eight,
    },
    emptyDot: {
      width: DimensionConstants.sixteen,
      height: DimensionConstants.sixteen,
      borderRadius: DimensionConstants.eight,
      borderWidth: DimensionConstants.two,
      borderColor: theme.emptydot,
      backgroundColor: 'transparent',
    },
    numpad: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: DimensionConstants.ten,
    },
    key: {
      width: DimensionConstants.eighty,
      height: DimensionConstants.eighty,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: DimensionConstants.five,
    },
    keyText: {
      fontSize: DimensionConstants.twentyEight,
      color: theme.black,
    },
    footerText: {
      color: theme.orangeText,
      textAlign: 'center',
      marginTop: DimensionConstants.ten,
      fontSize: DimensionConstants.seventeen,
      fontWeight: '500',
    },
  });
