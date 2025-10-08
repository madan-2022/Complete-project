import React, {
  useRef,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { View, Text, Alert, TouchableOpacity, StyleSheet } from 'react-native';
import CustomOtpInput from '../CustomOtpInput';
import styles from './css/OTPComponentCss';
import CustomText from '../CustomText/CustomText';
import { DimensionConstants } from '../../constants/DimensionConstants';
import { t } from 'i18next';

type OTPComponentProps = {
  onComplete: (otp: string) => void;
  title?: React.ReactNode;
  subTitle?: React.ReactNode;
  inputCount?: number;
  showError?: string;
  type?: string;
  textInOtpModal?: any;
  showState?: boolean;
  setShowState?: any;
};

const OTPComponent = forwardRef<any, OTPComponentProps>(
  (
    {
      onComplete,
      title,
      subTitle,
      inputCount = 4,
      showError = '',
      type,
      textInOtpModal,
      showState,
      setShowState,
    },
    ref,
  ) => {
    const [countdown, setCountdown] = useState(81);
    const [resendEnabled, setResendEnabled] = useState(false);

    const otpRef = useRef<any>(null);

    // Forward the clear method to parent component
    useImperativeHandle(ref, () => ({
      clear: () => {
        otpRef.current?.clear();
      },
    }));

    useEffect(() => {
      let interval: NodeJS.Timeout;

      if (countdown > 0) {
        interval = setInterval(() => {
          setCountdown(prev => prev - 1);
        }, 1000);
      } else {
        setResendEnabled(true);
      }

      return () => clearInterval(interval);
    }, [countdown]);

    const handleOtpComplete = (otp: string) => {
      if (onComplete) {
        onComplete(otp);
      }
    };

    const handleResendOtp = () => {
      if (!resendEnabled) return;
      setCountdown(81);
      setResendEnabled(false);
    };

    const formatTime = (sec: number) => {
      const m = Math.floor(sec / 60)
        .toString()
        .padStart(1, '0');
      const s = (sec % 60).toString().padStart(2, '0');
      return `${m}:${s}`;
    };
    useEffect(() => {
      if (setShowState) {
        setTimeout(() => {
          setShowState(false);
        }, 3000);
      }
    }, [showState]);
    return (
      <View style={styles.modalContent}>
        <CustomText style={styles.title}>{title}</CustomText>
        <CustomText style={styles.subtitle}>
          {t('nafath.Pleaseenterthenumberyoureceived')}
        </CustomText>

        <CustomOtpInput
          inputCount={inputCount}
          autoFocus
          onComplete={handleOtpComplete}
          containerStyle={styles.otpContainer}
          textInputStyle={[styles.otpBox, { textAlign: 'center' }]}
          ref={otpRef}
        />

        {showError && (
          <CustomText
            h14
            style={{
              color: 'red',
              textAlign: 'center',
              marginBottom: DimensionConstants.six,
            }}
          >
            {showError}
          </CustomText>
        )}

        <CustomText h14 h14Style={styles.timerText}>
          {countdown > 0
            ? ` ${subTitle} ${formatTime(countdown)} minutes`
            : t('RegisterAccount.Didntreceivethecode')}
        </CustomText>

        <TouchableOpacity
          onPress={handleResendOtp}
          disabled={countdown > 0}
          style={{ opacity: countdown > 0 ? 0.4 : 1 }}
        >
          <CustomText h14 h14Style={styles.resendText}>
            {!type
              ? t('RegisterAccount.RequestCall')
              : t('RegisterAccount.ResendCode')}
          </CustomText>
        </TouchableOpacity>
        {showState && (
          <View style={styles1.overlay}>
            <View style={styles1.modalContainer}>
              <Text style={styles1.message}>{textInOtpModal}</Text>
            </View>
          </View>
        )}
      </View>
    );
  },
);

export default OTPComponent;

const styles1 = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // dark transparent background
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  modalContainer: {
    width: '100%',
    borderWidth: 1,
    borderLeftWidth: 4,
    backgroundColor: 'white',
    borderLeftColor: 'red',
    borderColor: '#fff',
    borderRadius: 10,
    elevation: 5,
    marginTop: 150,
    height: 70,
    paddingHorizontal: 10, // horizontal padding thoda diya hai
    paddingVertical: 0, // vertical padding hata di
    alignItems: 'center', // horizontal center
    justifyContent: 'center', // vertical center
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  message: {
    fontSize: 15,
    textAlign: 'center',
    color: 'black',
    marginBottom: 0, // margin hata diya
    padding: 0, // padding hata diya
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
});
