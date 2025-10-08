import React from 'react';
import OTPComponent from '../../../../components/OTPComponent';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { RootState } from '@reduxjs/toolkit/query/react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import DufaaLogo from '../../../../assets/icons/DufaaLogo';
import Spacing from '../../../../components/Spacing';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import CustomText from '../../../../components/CustomText';
import { ColorConstants } from '../../../../constants/ColorConstants';
import { ImageConstants } from '../../../../constants/ImageConstants';
import HeaderImage from '../../../../components/HeaderImage';
import UnAuthHeader from '../../registrationFlow/unAuthHeader';

const IVRCallOTP: React.FC = () => {
  const { t } = useTranslation();

  const theme = useSelector((state: RootState) => state.theme.theme);

  type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
  const navigation = useNavigation();

  return (
    <View style={{ backgroundColor: ColorConstants.white, flex: 1 }}>
      <HeaderImage />
      <UnAuthHeader title={t('Account.RegisterDevice')} isBack />
      <Spacing height={73} />
      <View style={{ alignSelf: 'center' }}>
        <DufaaLogo height={100} width={100} />
      </View>
      <Spacing height={DimensionConstants.forty} />
      <View>
        <OTPComponent
          onComplete={() =>
            navigation.navigate('CustomResponseScreen', {
              ImageShow: ImageConstants.SuccessResponseImage,
              heading: t('Account.Devicesuccessfullyregistered'),
              btnText: t('Account.GotoSignin'),
            })
          }
          text={`${t('otp.voiceMessage')} ${'+966*** *** 234'}`}
        />
      </View>
    </View>
  );
};

export default IVRCallOTP;
