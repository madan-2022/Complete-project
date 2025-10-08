import React, { useRef, useState, useContext, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/Store';
import { LanguageContext } from '../../utils/languageContext';
import SnackbarHandler from '../SnackbarHandler/SnackbarHandler';
import Spacing from '../Spacing';
import CustomText from '../CustomText';
import { DimensionConstants } from '../../constants/DimensionConstants';
import CustomOtpInput from '../CustomOtpInput';

interface CommonOtpVerificationProps {
  title: string;
  description?: string;
  resendCode: () => void;
  handleSubmit: (otp: string) => void;
  otpDigit: number;
  mobileNumber?: string;
  show?: boolean;
  otpRef?: any;
}

const CommonOtpVerification: React.FC<CommonOtpVerificationProps> = ({
  title,
  description = '',
  resendCode,
  handleSubmit,
  otpDigit = 6,
  mobileNumber,
  show,
  otpRef,
}) => {
  const { t } = useTranslation();
  const { globalConfig } = useContext(LanguageContext);

  const TIMER_DURATION = Number(globalConfig?.OTP_TIMEOUT || 10);
  const dispatch = useDispatch<AppDispatch>();
  const theme = useSelector((state: RootState) => state.theme.theme);

  const [isError, setIsError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [isButtonVisible, setIsButtonVisible] = useState(false);
  const [resendTimer, setResendTimer] = useState(TIMER_DURATION || 90);

  const [resentOTP, setResendOtp] = useState(
    Number(globalConfig?.MAX_OTP_COUNT || 3),
  );

  const handleComplete = async (data: string) => {
    try {
      if (
        handleSubmit &&
        retryCount < Number(globalConfig?.MAX_RETRY_COUNT || 3)
      ) {
        const count = retryCount + 1;
        setRetryCount(count);

        handleSubmit(data);

        setIsError(false);
      } else {
        SnackbarHandler.errorToast(
          'Maximum limit for current OTP exceed, Please generate New OTP',
        );
      }
    } catch (error) {
      setIsError(true);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };

  const triggerResendOTP = () => {
    if (resentOTP) {
      const newCnt = resentOTP - 1;
      setResendOtp(newCnt);
      setIsButtonVisible(false);
      setResendTimer(TIMER_DURATION);
      setRetryCount(0);
      if (resendCode) resendCode();
    }
  };

  useEffect(() => {
    if (resendTimer === 0) {
      setIsButtonVisible(true);
      return;
    }
    const intervalId = setInterval(() => {
      setResendTimer(prevSeconds => prevSeconds - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [resendTimer]);

  return (
    <>
      <View>
        <CustomText
          h28
          fontWeight="500"
          h28Style={{ textAlign: 'center' }}
          color={theme?.colors?.primaryColor}
        >
          {title}
        </CustomText>
        <Spacing height={DimensionConstants.five} />
        <CustomText
          h18
          fontWeight="400"
          h18Style={{ textAlign: 'center' }}
          color={theme?.colors?.onBoardingGray}
        >
          {t('we are automatically detecting a SMS')}
        </CustomText>
        <CustomText
          h18
          fontWeight="400"
          h18Style={{ textAlign: 'center' }}
          color={theme?.colors?.onBoardingGray}
        >
          {description || 'send to your mobile number'} {mobileNumber}
        </CustomText>
        <Spacing height={DimensionConstants.twentyFour} />

        <CustomOtpInput
          ref={otpRef}
          inputCount={otpDigit}
          onComplete={handleComplete}
        />
        <Spacing height={DimensionConstants.sixteen} />

        {show ? (
          <CustomText
            h16
            fontWeight="700"
            style={{ textAlign: 'center' }}
            color={theme?.colors?.redColor}
          >
            {t('VerifyOTP.errorOtp')}
          </CustomText>
        ) : (
          <CustomText
            h16
            fontWeight="700"
            style={{ textAlign: 'center' }}
            color={theme?.colors?.onBoardingGray}
          >
            {t('VerifyOTP.DidnotReceiveCode')}
          </CustomText>
        )}

        <Spacing height={DimensionConstants.eight} />

        {!isError && (
          <CustomText
            h16
            fontWeight="900"
            style={{ textAlign: 'center', textDecorationLine: 'underline' }}
            color={
              !isButtonVisible
                ? theme?.colors?.lightGray
                : theme?.colors?.primaryColor
            }
            onPress={triggerResendOTP}
          >
            {!isButtonVisible ? 'Resend OTP' : t('RegisterAccount.ResendCode')}
          </CustomText>
        )}

        <Spacing height={DimensionConstants.ten} />
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <CustomText
            h16
            fontWeight={'700'}
            color={theme?.colors?.timergray}
            h16Style={styles.timerText}
          >
            {formatTime(resendTimer)}
          </CustomText>
        </View>
      </View>
    </>
  );
};

export default CommonOtpVerification;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // White with 50% opacity
    zIndex: 1, // Make sure it appears above other components
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2, // Ensure the loader is on top
  },
});
