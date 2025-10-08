import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';

import { DimensionConstants } from '../../../constants/DimensionConstants';
import Spacing from '../../../components/Spacing';
import CustomText from '../../../components/CustomText';
import CustomButton from '../../../components/CustomButton';
import HeaderImage from '../../../components/HeaderImage';
import UnAuthHeader from '../../unAuth/registrationFlow/unAuthHeader';
import { useSelector } from 'react-redux';
import MainContainer from '../../../components/MainContainer/MainContainer';
import { t } from 'i18next';
import { ImageConstants } from '../../../constants/ImageConstants';
import { RootState } from '../../../redux/Store';
import { ColorConstants } from '../../../constants/ColorConstants';
import NafithLogo from '../../../assets/icons/Nafithlogo';

const PromissoryNote = () => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const route = useRoute();
  const navigate = useNavigation();
  const { status = 'Pending' } = route?.params || {};

  const handleProceed = () => {
    if (status !== t('promissory-screen.Pending')) {
      // Your navigation logic here
    }
  };

  const maskPhoneNumber = (phoneNumber: string): string => {
    if (!phoneNumber || phoneNumber.length < 7) return phoneNumber;

    const start = phoneNumber.slice(0, 4); // e.g. "+966"
    const end = phoneNumber.slice(-3); // e.g. "234"

    return `${start}*** ***${end}`;
  };

  return (
    <MainContainer
      containerStyle={{ backgroundColor: theme?.backgroundColor }}
      contentContainerStyle={{ flexGrow: 1 }}
      isHeaderImage
      headerComponent={
        <UnAuthHeader
          queryNot
          title={t('promissory-screen.ApplicationStatus')}
          showLanguageIcon={false}
        />
      }
      primaryButton={{
        label: t('promissory-screen.SaveExit'),
        onPress: () => {},
      }}
      secondaryButton={{
        label: t('promissory-screen.Proceed'),
        onPress: () => {},
      }}
    >
      <Spacing height={DimensionConstants.ninety} />

      <View style={styles.card}>
        <NafithLogo />
        <Spacing height={DimensionConstants.twenty} />

        <CustomText
          h20
          h20Style={{ color: ColorConstants.black, fontWeight: '700' }}
        >
          {t('promissory-screen.PromAccept')}
        </CustomText>

        <Spacing height={DimensionConstants.five} />

        <LinearGradient
          colors={['#FFFFFF', '#FFFAF1', '#FFEBC7']}
          start={{ x: 1, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statusWrapper}
        >
          <CustomText
            h14
            h14Style={{
              color: ColorConstants.progressOrange,
              fontWeight: '700',
            }}
          >
            {status}
          </CustomText>
        </LinearGradient>

        <CustomText
          h14
          h14Style={{ color: ColorConstants.lightBlack }}
          style={styles.description}
        >
          {t('promissory-screen.SMSreceive')}
          <CustomText
            h14
            h14Style={{ color: ColorConstants.lightBlack, fontWeight: '600' }}
            color={theme?.primaryTextColor}
          >
            {maskPhoneNumber('+96656789234')}
          </CustomText>
          {'\n'}
          {t('promissory-screen.follow')}
        </CustomText>
      </View>

      <Spacing height={DimensionConstants.twentyFive} />
    </MainContainer>
  );
};

export default PromissoryNote;

const styles = StyleSheet.create({
  card: {
    marginTop: DimensionConstants.twentyFive,
    backgroundColor: '#fff',
    borderRadius: DimensionConstants.twenty,
    padding: DimensionConstants.twenty,
    margin: DimensionConstants.ten,
    alignItems: 'center',
    shadowRadius: 6,
  },
  heading: {
    textAlign: 'center',
    marginBottom: 8,
    color: '#000',
  },
  statusWrapper: {
    backgroundColor: '#FFF1CC',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 12,
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
  },
  gradientButton: {
    alignSelf: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
    marginHorizontal: 16,
    width: '90%',
    alignItems: 'center',
  },
  gradientLabel: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});
