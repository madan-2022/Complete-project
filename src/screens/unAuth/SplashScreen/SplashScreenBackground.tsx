import React from 'react';
import { ImageBackground, StyleSheet, View, Dimensions } from 'react-native';
import { ImageConstants } from '../../../constants/ImageConstants';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const SplashScreenBackground: React.FC = () => {
  return (
    <ImageBackground
      source={ImageConstants.splashScreenBackgroundImage}
      resizeMode="repeat"
      style={styles.backgroundImage}
    />
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: screenWidth,
    height: screenHeight,
    zIndex: -1,
  },
});

export default SplashScreenBackground;
