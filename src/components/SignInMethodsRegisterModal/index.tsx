import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  BackHandler,
  Animated,
  Image,
  Alert,
} from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import styles from './css/SignInMethodsRegisterModalCss';
import OtpModal from '../OTPComponent/index';
import DeviceInfo from 'react-native-device-info';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

type SignInMethodsModalProps = {
  visible: boolean;
  onClose: () => void;
};



const SignInMethodsModal: React.FC<SignInMethodsModalProps> = ({
  visible,
  onClose,
}) => {
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [showOtpPrompt, setShowOtpPrompt] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [biometricLocked, setBiometricLocked] = useState(false);
  const [flowMode, setFlowMode] = useState<'biometric' | 'pin' | null>(null);
  const animation = useRef(new Animated.Value(0)).current;


  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    if (!visible) {
      setIsBiometricEnabled(false);
      setShowOtpPrompt(false);
      setShowOtpModal(false);
      setBiometricLocked(false);
      setFlowMode(null);
      animation.setValue(0);
    }
  }, [visible]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (visible) {
        onClose();
        return true;
      }
      return false;
    });
    return () => backHandler.remove();
  }, [visible, onClose]);

  const toggleBiometric = () => {
    if (showOtpPrompt || biometricLocked) return;

    const toValue = isBiometricEnabled ? 0 : 1;
    Animated.timing(animation, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();

    setIsBiometricEnabled(!isBiometricEnabled);
    setFlowMode('biometric');
    setShowOtpPrompt(true);
  };

  const handleSetPin = () => {
    if (showOtpPrompt) return;
    setFlowMode('pin');
    setShowOtpPrompt(true);
  };

  const handleOtpSend = async () => {
    try {
      const uniqueId = await DeviceInfo.getUniqueId();
      const ip = await DeviceInfo.getIpAddress();

      const mobileNumber = '1234567892';

      function generateTransactionId(length = 10) {
        const min = Math.pow(10, length - 1);
        const max = Math.pow(10, length) - 1;
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      const payload = {
        mobileNumber,
        nationalId: '0000000000',
        transactionId: generateTransactionId(10).toString(),
        routingKey: 'signup',
        deviceId: uniqueId,
        latitude: '',
        longitude: '',
        ip,
      };

      const response = await fetch(
        'http://192.168.154.246:8080/Dufaafinance/api/device-registration/initiate',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      const responseData = await response.json();

      if (responseData.statusCode == 200) {
        setShowOtpPrompt(false);
        setShowOtpModal(true);
      } else {
        Alert.alert('Failed to send OTP', responseData.statusMsg || 'Try again.');
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      Alert.alert('Error', 'Something went wrong. Try again.');
    }
  };

  const handleOtpSkip = () => {
    const toValue = isBiometricEnabled ? 0 : 1;
    Animated.timing(animation, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();

    setIsBiometricEnabled(prev => !prev);
    setShowOtpPrompt(false);
    setFlowMode(null);

    navigation.navigate('Dashboard'); // ✅ Navigates on skip
  };

  const handleBiometricRegister = async () => {
    const rnBiometrics = new ReactNativeBiometrics();
    const { available, biometryType } = await rnBiometrics.isSensorAvailable();

    if (available && biometryType) {
      rnBiometrics
        .simplePrompt({ promptMessage: 'Confirm biometric to enable login' })
        .then(resultObject => {
          const { success } = resultObject;

          if (success) {
            setBiometricLocked(true);
          }
        })
        .catch(error => {
          console.log('Biometric error:', error);
        });
    }
  };

  const backgroundColor = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['#D9D9D9', '#f99b23'],
  });

  const knobTranslateX = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          <View style={styles.dragHandle} />
          <Image
            source={require('../../assets/images/Onboarding.png')}
            style={styles.modalImage}
            resizeMode="stretch"
          />
          <Text style={styles.title}>Sign In Methods</Text>
          <Text style={styles.subtitle}>
            Enable easy sign in with the following methods. You can always modify these in your profile.
          </Text>

          <TouchableOpacity
            style={[styles.optionButton, biometricLocked && { opacity: 0.5 }]}
            onPress={toggleBiometric}
            activeOpacity={1}
            disabled={biometricLocked}
          >
            <Text style={styles.optionText}>Use Biometric</Text>
            <Animated.View style={[styles.toggleContainer, { backgroundColor }]}>
              <Animated.View
                style={[styles.knob, { transform: [{ translateX: knobTranslateX }] }]}
              />
            </Animated.View>
          </TouchableOpacity>

          {showOtpPrompt && (
            <View style={styles.otpPromptContainer}>
              <Text style={styles.otpPromptText}>
                OTP will be sent to your registered mobile number
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 }}>
                <TouchableOpacity style={styles.otpButtonYes} onPress={handleOtpSend}>
                  <Text style={styles.otpButtonText}>Yes</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.otpButtonSkip} onPress={handleOtpSkip}>
                  <Text style={styles.otpSkipButtonText}>Skip</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <TouchableOpacity style={styles.optionButton} onPress={handleSetPin}>
            <Text style={styles.optionText}>Set Pin</Text>
            <Image
              source={require('../../assets/images/Onboarding.png')}
              style={{ width: 24, height: 24 }}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.doneButton}
            onPress={() => navigation.navigate('Dashboard')} // ✅ Navigate on Done
          >
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => navigation.navigate('Dashboard')} // ✅ Navigate on Skip
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>

      <OtpModal
        visible={showOtpModal}
        onClose={() => setShowOtpModal(false)}
        phoneNumber="1234567892"
        onSuccess={() => {
          setShowOtpModal(false);
          if (flowMode === 'biometric') {
            setTimeout(() => {
              handleBiometricRegister();
            }, 500);
          } else if (flowMode === 'pin') {
            onClose();
            setTimeout(() => {
              navigation.navigate('SetPinScreen'); // 🔁 change as needed
            }, 300);
          }
        }}
      />
    </Modal>
  );
};

export default SignInMethodsModal;
