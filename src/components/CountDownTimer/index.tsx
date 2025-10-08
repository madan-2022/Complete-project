import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '../CustomText';
import { DimensionConstants } from '../../constants/DimensionConstants';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../redux/Store';
import { useTranslation } from 'react-i18next';
import Spacing from '../Spacing';

interface CountDownTimerProps {
  NoText?: boolean;
  isOtp?: boolean;
  resendTimer?: number;
  resentOTP?: number;
  setResendOtp?: (value: boolean) => void;
  setRetryCount?: (count: number) => void;
  TIMER_DURATION?: number;
  setResendTimer?: (value: number) => void;
}

const CountDownTimer: React.FC = (props: CountDownTimerProps) => {
  const initialTime = props?.resendTimer; // 3 minutes for testing
  const [time, setTime] = useState<number>(initialTime);
  const theme = useSelector((state: RootState) => state.theme.theme);
  const { t } = useTranslation();
  const [isActive, setIsActive] = useState<boolean>(true);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isActive) {
      timer = setInterval(() => {
        setTime(prevTime => {
          if (prevTime <= 0) {
            clearInterval(timer);
            setIsActive(false);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isActive]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(
      2,
      '0',
    )}`;
  };

  const isDisabled = time > 0;

  const resendVerifyCode = async () => {
    if (props?.resentOTP) {
      const newCnt = props?.resentOTP - 1;
      props?.setResendOtp(newCnt);
      props?.setResendTimer(props?.TIMER_DURATION);

      setTime(props?.TIMER_DURATION)
      setIsActive(true)

      props?.setRetryCount(0);
    }
  };

  return (
    <View style={styles.container}>
      {!props?.NoText || props.isError ? (
        <>
          <CustomText
            h16
            fontWeight="900"
            style={{ textAlign: 'center', textDecorationLine: 'underline' }}
            color={
              isDisabled
                ? theme?.colors?.lightGray
                : theme?.colors?.primaryColor
            }
            // onPress={!isDisabled ? resetTimer : undefined}
            onPress={resendVerifyCode}>
            {props?.isOtp ? 'Resend OTP' : t('RegisterAccount.ResendCode')}
          </CustomText>
          <Spacing height={DimensionConstants.eight} />
        </>
      ) : (
        <></>
      )}
      <CustomText
        h16
        fontWeight={'700'}
        color={theme?.colors?.timergray}
        h16Style={styles.timerText}>
        {formatTime(time)}
      </CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    marginBottom: DimensionConstants.twenty,
  },
  textUnderLine: {
    height: 1,
    width: 86,
    alignSelf: 'center',
    marginBottom: 10,
  },
});

export default CountDownTimer;
