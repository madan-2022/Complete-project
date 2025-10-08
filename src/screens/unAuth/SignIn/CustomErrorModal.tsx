import React from 'react';
import { View } from 'react-native';
import ShowError from '../../../assets/images/showError';
import CustomButton from '../../../components/CustomButton';
import CustomText from '../../../components/CustomText';
import { ColorConstants } from '../../../constants/ColorConstants';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { useNavigation } from '@react-navigation/native';
import Spacing from '../../../components/Spacing';

const CustomErrorModal = ({
  Path,
  ImagePath,
  heading,
  text,
  btnText,
  setVisible,
}) => {
  const navigation = useNavigation();
  return (
    <View>
      <View style={{ alignItems: 'center' }}>
        <ImagePath />
        <CustomText
          h20
          h20Style={{ fontWeight: 600, color: ColorConstants.black }}
        >
          {heading}
        </CustomText>
        <CustomText
          style={{
            textAlign: 'center',
            margin: DimensionConstants.ten,
            fontWeight: 200,
          }}
        >
          {text}
        </CustomText>
        <Spacing height={20} />
        <CustomButton
          onPress={() => {
            navigation.navigate(Path);
          }}
          style={{
            width: DimensionConstants.threeHundredEleven,
            marginBottom: DimensionConstants.twenty,
          }}
          title={btnText}
        />
      </View>
    </View>
  );
};

export default CustomErrorModal;
