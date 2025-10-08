import React from 'react';
import { Text, View } from 'react-native';
import HeaderImage from '../../../../components/HeaderImage';
import DufaaLogo from '../../../../assets/images/dufaaLogo';
import CustomText from '../../../../components/CustomText';
import Spacing from '../../../../components/Spacing';
import CustomButton from '../../../../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next'; // ✅ added

const LoanApplicationFailure = () => {
  const navigation = useNavigation();
  const { t } = useTranslation(); // ✅ added

  return (
    <View style={{ flex: 1 }}>
      <HeaderImage />
      <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, marginHorizontal: 20 }}>
        <DufaaLogo height={120} width={120} />
        <CustomText style={{ color: 'black', fontSize: 16, fontWeight: '600' }}>
          {t('loanFailure.notEligible')}
        </CustomText>
        <Spacing height={10} />
        <CustomText
          style={{
            color: '#65554F',
            fontSize: 16,
            fontWeight: '400',
            textAlign: 'center',
          }}
        >
          {t('loanFailure.notEligibleMessage')}
        </CustomText>
      </View>

      <View style={{ marginHorizontal: 20, bottom: 20 }}>
        <CustomButton
          onPress={() => {
            navigation.navigate('AdditionalDocument');
          }}
          title={t('loanFailure.goBackHome')}
        />
      </View>
    </View>
  );
};

export default LoanApplicationFailure;
