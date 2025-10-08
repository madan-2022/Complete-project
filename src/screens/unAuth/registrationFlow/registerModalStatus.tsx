import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '../../../components/CustomText';
import CustomButton from '../../../components/CustomButton';
import DufaaLogo from '../../../assets/images/dufaaLogo';
import { modalDetailsConfigs } from './statusDetails';
import Spacing from '../../../components/Spacing';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import ShowError from '../../../assets/images/ShowError';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { maskNumber, showToast } from '../../../utils/utils';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

type Props = {
  verificationCode?: string;
};

const registerModalStatus: React.FC<Props> = ({
  verificationCode,
  onClose,
}) => {
  const currentModal = modalDetailsConfigs.find(
    modal => modal?.key === verificationCode,
  );
  const { t } = useTranslation();

  const createAccountData = useSelector(
    (state: RootState) => state.registration.createAccount,
  );

  const navigation = useNavigation();

  const submitReRegisterDevice = () => {
    if (onClose) {
      onClose();
    }

    setTimeout(() => {
      navigation.navigate('ResetPasswordOTPScreen', {
        title: t('Account.RegisterDevice'),
        maskedNo: maskNumber(createAccountData?.mobileNumber),
        type: false,
        originForm: 're',
      });
    }, 1000);
  };

  const navigationUrl = () => {
    if (onClose) {
      onClose();
    }
    if (currentModal?.key === 'TAHQUE_FAILED') {
      navigation.navigate('ChangeMobile', { type: 'nafathfailed' });
    } else if (currentModal?.key === 'NAFATH_FAILED') {
      navigation.navigate('createAccount');
  }
    else {
      showToast(t("error-message.Accessdenied"), 'error')
      navigation.navigate(currentModal?.navigateTo);
    }
  };

  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center' }}>
        {currentModal?.status === 'error' ? (
          <ShowError width={200} height={100} />
        ) : (
          <DufaaLogo width={200} height={80} />
        )}
      </View>

      <Spacing height={DimensionConstants.twenty} />

      <CustomText h18 h18Style={styles.title}>
        {currentModal?.title}
      </CustomText>
      <Spacing height={DimensionConstants.ten} />

      <CustomText h14 h14Style={styles.description}>
        {currentModal?.description}
      </CustomText>

      <Spacing height={DimensionConstants.thirty} />

      {/* {verificationCode === 'DEVICE_NOT_REGISTERED' ? (
        <CustomButton
          onPress={submitReRegisterDevice}
          title={currentModal?.primaryAction}
        />
      ) : ( */}

      {currentModal?.key === 'DEVICE_NOT_REGISTERED' ? (
        <>
          <CustomButton
            onPress={submitReRegisterDevice}
            title={t('Account.RegisterDevice')}
          />
          <Spacing height={DimensionConstants.ten} />
          <CustomButton
            onPress={navigationUrl}
            title={t('Account.BacktoSignIn')}
            style={{ backgroundColor: '#fff' }}
            textColor="#000"
          />
        </>
      ) : (
        <CustomButton
          onPress={navigationUrl}
          title={currentModal?.primaryAction}
        />
      )}

      {/* )} */}
    </View>
  );
};

export default registerModalStatus;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    fontWeight: '700',
    color: '#444',
  },
  description: {
    color: '#444',
    textAlign: 'center',
  },
});
