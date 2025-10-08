import React from 'react';
import { Text, View, Image } from 'react-native';
import { DimensionConstants } from '../../constants/DimensionConstants';
import Spacing from '../Spacing';
import CustomText from '../CustomText';
import CustomButton from '../CustomButton';
import { useNavigation, useRoute } from '@react-navigation/native';
import HeaderImage from '../HeaderImage';
import UnAuthHeader from '../../screens/unAuth/registrationFlow/unAuthHeader';
import { RootState } from '../../redux/Store';
import { useSelector } from 'react-redux';

const CustomResponseScreen = () => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  const route = useRoute();
  const navigate = useNavigation();
  const { ImageShow, heading, btnText, urlTo, title } = route?.params || {};
  console.log('what is urlTo', urlTo);

  return (
    <View style={{ flex: 1 }}>
      <HeaderImage />
      <UnAuthHeader queryNot={false} title={title} />
      <Spacing height={DimensionConstants.oneHundred} />

      <Image
        source={ImageShow}
        style={{
          width: 200,
          height: 200,
          alignSelf: 'center',
          marginRight: DimensionConstants?.fifty,
        }}
      />

      <Spacing height={35} />

      <CustomText h20 color="black" style={{ textAlign: 'center' }}>
        {heading}
      </CustomText>

      <View
        style={{
          flex: 1,
        }}
      />

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          alignItems: 'center',
          width: '100%',
          padding: 20,
        }}
      >
        <CustomButton
          style={{ width: '100%' }}
          title={btnText}
          onPress={() => navigate.navigate(urlTo)}
        />
      </View>
    </View>
  );
};

export default CustomResponseScreen;
