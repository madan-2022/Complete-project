import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import CustomText from '../../../../components/CustomText';
import CustomButton from '../../../../components/CustomButton';
import NafathVerification from '../../../../assets/icons/nafathVerification';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import registerService from '../registerService';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import { useTranslation } from 'react-i18next';
import { showToast } from '../../../../utils/utils';
import { useNavigation } from '@react-navigation/native';

const NafathVerifyScreen = ({
  onComplete,
  setOtpVerificationModel,
  setActiveStatusModal,
  onCloseNafathModal,
}) => {
  const { t } = useTranslation();
  const [stopNafath, setStopNafth] = useState(false);
  const [timer, setTimer] = useState(60);
  const [isRequesting, setIsRequesting] = useState(false);

  const intervalRef = useRef<NodeJS.Timer | null>(null);
  const pollingRef = useRef<NodeJS.Timer | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null); // NEW

  const theme = useSelector((state: RootState) => state.theme.theme);
  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;
  const navigation = useNavigation();

  useEffect(() => {
    // Countdown timer
    if (timer > 0) {
      intervalRef.current = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    }else{
      console.log("hii bhaii")
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [timer]);

  useEffect(() => {
    if (!stopNafath) {
      pollingRef.current = setInterval(() => {
        checkNafathStatus();
      }, 5000);
    }

    // 60-second timeout fallback
    timeoutRef.current = setTimeout(() => {
      if (!stopNafath) {
        setStopNafth(true);
        if (pollingRef.current) {
          clearInterval(pollingRef.current);
          pollingRef.current = null;
        }
        if (onCloseNafathModal) {
          onCloseNafathModal();
        }
        setActiveStatusModal('NAFATH_FAILED');
      }
    }, 60000);

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [stopNafath]);

  const handleVerifyTahakuf = async () => {
    const payload = {
      personId: createAccount?.nationalId,
      mobile: '966' + createAccount?.mobileNumber,
    };
    try {
      const response = await registerService.verifyTahakuf(payload);

      console.log('response?.data?.data', response?.data?.data?.response?.owner)

      return response?.data?.data?.response?.owner === true;
    } catch (err) {
      console.log('Tahaquq Error:', err?.response?.data?.statusMsg);
      return false;
    }
  };

  const checkNafathStatus = async () => {
    const payload = {
      nationalId: createAccount?.nationalId,
    };

    try {
      const response = await registerService.nafathUpdateStatus(payload);
      console.log(response,"dhjhfjhfjhdhfjd",response?.data?.data?.statusCode)
      console.log(response?.data?.data)
      if (response?.data?.data?.statusCode === 200) {
        setStopNafth(true); // Set to true to stop further polling
        
        if (pollingRef.current) {
          clearInterval(pollingRef.current);
          pollingRef.current = null;
        }
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }

        const result = await handleVerifyTahakuf();

        console.log("result", result)
        
        if (result) {
          if (onCloseNafathModal) {
            onCloseNafathModal();
          }
          
          setTimeout(() => {
            setOtpVerificationModel(true);
            onComplete();
          }, 300);
        } else {
          if (onCloseNafathModal) {
            onCloseNafathModal();
          }
          setTimeout(() => {
            setActiveStatusModal('TAHQUE_FAILED');
          }, 300);
        }
      }
    } catch (error) {
      const errorMsg = error?.response?.data?.message || t('common.something');

      showToast(errorMsg, 'error');
      setStopNafth(true); // Stop polling on error
      setActiveStatusModal('NAFATH_FAILED');
// 
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
        pollingRef.current = null;
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      setActiveStatusModal('NAFATH_FAILED');
      if (onCloseNafathModal) {
        onCloseNafathModal();
      }
    }
  };

  const handleRequestCode = () => {
    setIsRequesting(true);
    setTimer(60);
    setTimeout(() => setIsRequesting(false), 1000);
  };



  return (
    <View style={styles.container}>
      <CustomText
        h24
        h24Style={{
          color: '#008069',
          textAlign: 'center',
          fontWeight: 'bold',
          marginTop: 20,
          flexDirection: 'row',
          gap: 6,
        }}
      >
        <NafathVerification />
      </CustomText>
      <CustomText
        h18
        color={theme?.primaryTextColor}
        h18Style={{ textAlign: 'center', fontWeight: '700' }}
      >
        {t('nafath.title')}
      </CustomText>
      <CustomText
        h14
        color={theme?.termText}
        h14Style={{
          fontWeight: '400',
          textAlign: 'center',
          marginTop: 10,
          marginBottom: 24,
        }}
      >
        {t('nafath.description')}
      </CustomText>
      <View style={styles.codeBox}>
        <Text style={styles.codeText}>{createAccount?.Random}</Text>
      </View>
      <CustomButton
        style={{ backgroundColor: '#F3F3F3' }}
        disabled={timer > 0 || isRequesting}
        onPress={handleRequestCode}
        title={
          <>
            {isRequesting ? (
              <ActivityIndicator color="#666" />
            ) : (
              <CustomText
                h14
                color={theme?.borderColor}
                h14Style={{ fontWeight: '700' }}
              >
                {t('nafath.requestCode', {
                  timer: timer > 0 ? `(${timer})` : '',
                })}
              </CustomText>
            )}
          </>
        }
      />
    </View>
  );
};

export default NafathVerifyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  codeBox: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderColor: '#11998E',
    borderWidth: DimensionConstants.two,
    borderRadius: DimensionConstants.sixteen,
    marginBottom: 30,
  },
  codeText: {
    fontSize: 28,
    color: '#11998E',
    fontWeight: '600',
  },
});
