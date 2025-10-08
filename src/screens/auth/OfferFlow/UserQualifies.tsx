import { Image, View } from 'react-native';
import React from 'react';
import MainContainer from '../../../components/MainContainer/MainContainer';
import { ImageConstants } from '../../../constants/ImageConstants';
import { RootState } from '../../../redux/Store';
import { useSelector } from 'react-redux';
import CustomText from '../../../components/CustomText';
import { t } from 'i18next';
import DufaaLogo from '../../../assets/icons/DufaaLogo';
import { useNavigation } from '@react-navigation/native';
import { styles } from './Styling';

const UserQualifies = () => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const navigation = useNavigation();
  return (
    <MainContainer
      scrollable
      isHeaderImage
      containerStyle={{ backgroundColor: theme?.whiteColor }}
      contentContainerStyle={styles.contentWrapper}
      primaryButton={{
        label: t('offer-screens.viewOffer'),
        onPress: () => navigation?.navigate('ViewOffer' as never),
      }}
    >
      <View style={styles.topBlock}>
        <Image
          source={ImageConstants.illustration}
          style={styles.illustration}
        />

        <View style={styles.centerContent}>
          <CustomText h20 color={theme?.orangeText} h20Style={styles.titleText}>
            {t('offer-screens.YouQualify')}
          </CustomText>

          <CustomText h15 color={theme?.darkText}>
            {t('offer-screens.YouAreEligiblefor')}
          </CustomText>

          <View style={styles.amountRow}>
            <Image
              source={ImageConstants.CurrencyLogo}
              style={styles.currencyIcon}
              resizeMode="contain"
            />
            <CustomText
              h30
              color={theme?.darkText}
              h30Style={styles.amountText}
            >
              {t('14,400')}
            </CustomText>
          </View>
        </View>
      </View>
      <DufaaLogo height={32} width={51} style={styles.logo} />
    </MainContainer>
  );
};

export default UserQualifies;
