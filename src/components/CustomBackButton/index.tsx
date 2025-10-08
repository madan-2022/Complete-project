import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import useAppNavigation from '../../navigation/useAppNavigation';
import {ImageConstants} from '../../constants/ImageConstants';
import BackArrow from '../../assets/icons/BackArrow';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux/Store';
import {DimensionConstants} from '../../constants/DimensionConstants';

const CustomBackButton = () => {
  const navigation = useAppNavigation();
  const theme = useSelector((state: RootState) => state.theme.theme);

  return (
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <ImageBackground
        source={ImageConstants?.pentagon}
        tintColor={theme?.colors?.profileBg}
        style={styles?.imageBG}>
        <View style={styles?.alignCenter}>
          <BackArrow color={theme?.colors?.primaryColor} />
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default CustomBackButton;

const styles = StyleSheet.create({
  imageBG: {
    height: DimensionConstants?.fifty,
    width: DimensionConstants?.fifty,
    resizeMode: 'contain',
    justifyContent: 'center',
  },
  alignCenter: {
    alignSelf: 'center',
  },
});
