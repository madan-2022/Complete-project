import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomText from '../../../../../components/CustomText';
import LinearGradient from 'react-native-linear-gradient';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import { ImageConstants } from '../../../../../constants/ImageConstants';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/Store';
import { ColorConstants } from '../../../../../constants/ColorConstants';
import ReactNativeBiometrics from 'react-native-biometrics';
import Spacing from '../../../../../components/Spacing';
import CustomButton from '../../../../../components/CustomButton';
import BottomSheetModal from '../../../../../components/bottomSheetModal';
import SetPasscodeContent from './SetPasscodeContent';
import { useNavigation, useRoute } from '@react-navigation/native';
import api from '../../registerService';
import SignInMethodsContent from './SignInMethodsContent';
import { useTranslation } from 'react-i18next';
import UnAuthHeader from '../../unAuthHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import registerService from '../../registerService';

const BioMpinConfirmScreen = () => {
  const { t } = useTranslation();
  const route = useRoute();
  const rnBiometrics = new ReactNativeBiometrics();
  const registerData = useSelector((state: RootState) => state.registration);

  const { createAccount } = registerData;
  const theme = useSelector((state: RootState) => state.theme.theme);
  const styles = createStyles(theme);
  const [pin, setPin] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showNextModal, setShowNextModal] = useState(false);

  const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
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

  const [showBlur, setShowBlur] = useState(false);

  const handleFaceId = async () => {
    try {
      setShowBlur(true);
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();

      if (available && biometryType) {
        await handleBiometricVerification();
      } else {
        Alert.alert(t('bio-mpin.noBiometricFound'));
      }
    } catch (error: any) {
      Alert.alert(
        t('bio-mpin.error'),
        `${t('bio-mpin.errorCheckingBiometric')}: ${error.message}`,
      );
    } finally {
      setShowBlur(false);
    }
  };

  const handleBiometricVerification = async () => {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: t('bio-mpin.confirmIdentity'),
      });

      if (success) {
        CheckBiometricVerification();
      } else {
        Alert.alert(t('bio-mpin.cancelled'), t('bio-mpin.userCancelled'));
      }
    } catch (error: any) {
      Alert.alert(
        t('bio-mpin.error'),
        `${t('bio-mpin.generalError')}: ${error.message}`,
      );
    }
  };

  const handleKeyPress = (digit: string) => {
    if (pin.length < 6) {
      setPin(prev => prev + digit);
    }
  };

  const CheckBiometricVerification = async () => {
    const payload = {
      transactionId: createAccount?.TransactionID,
    };

    try {
      const response = await api.setBioMetric(payload);
      const resJson = response.data;
      // navigation.navigate('SetPassword');
    } catch (error) {
      console.error('OTP Verification Error:', error);
    }
  };

  async function showSetMpin() {
    if (route?.params?.pin === pin) {
      const payload = {
        nationalId: createAccount?.nationalId,
        mobileNumber: createAccount?.mobileNumber,
        mpin: pin,
        routingKey: 'Signup',
      };

      try {
        const response = await api.setMpin(payload);
        const resJson = response.data;

        console.log(resJson,"rserserseresr",payload)

        setShowModal(true);
      } catch (error) {
        console.error('Set MPIN Error:', error);
      }
    } else {
      Alert.alert(t('bio-mpin.wrongMpin'));
    }
  }
const navigation=useNavigation();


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
    <View>
      <UnAuthHeader title={t('bio-mpin.confirmPasscode')} isBack />

      <Spacing height={DimensionConstants.eighty} />
      <CustomText style={{ textAlign: 'center' }}>
        {t('bio-mpin.enterSixDigitPasscode')}
      </CustomText>
      {renderPinDots()}

      <View style={{ alignItems: 'center' }}>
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
        <Spacing height={DimensionConstants.forty} />
        <CustomButton
          title={t('bio-mpin.setPasscode')}
          style={{
            width: DimensionConstants.threeHundredEleven,
            height: DimensionConstants.fiftyTwo,
          }}
          onPress={showSetMpin}
        />

        <BottomSheetModal
          visible={showModal}
          onClose={() => setShowModal(false)}
          height={DimensionConstants.threeHundred}
        >
          <SetPasscodeContent
            content={t('bio-mpin.passcodeSuccess')}
            onClose={() => {
              setShowModal(false);
              setTimeout(()=>{
              setShowNextModal(true);

              },600)
            }}
          />
        </BottomSheetModal>

        <BottomSheetModal
          visible={showNextModal}
          onClose={() => setShowNextModal(false)}
          height={560}
        >
                    <SignInMethodsContent
                    
                    onClose={() => {
                    setShowNextModal(false);
                    setTimeout(() => {
                    navigation.navigate('Dashboard');
                    }, 600);
                  }}
                   setShowSignInMethodModal={setShowNextModal} value={true} />
        </BottomSheetModal>
      </View>
    </View>
  );
};

export default BioMpinConfirmScreen;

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
      backgroundColor: 'rgba(255, 255, 255, 0.6)',
      zIndex: 99,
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
  });
