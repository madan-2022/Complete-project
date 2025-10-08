import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import { ImageConstants } from '../../constants/ImageConstants';
import { DimensionConstants } from '../../constants/DimensionConstants';

const CustomLoader = ({ visible = true }) => {
  const spinAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Start spinning animation
      Animated.loop(
        Animated.timing(spinAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ).start();

      // Fade in animation
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      // Fade out animation
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, spinAnim, fadeAnim]);

  const rotateInterpolate = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  if (!visible) return null;

  return (
    <Animated.View style={[styles.loaderWrapper, { opacity: fadeAnim }]}>
      {/* Multiple layered blur effect with dark overlay */}
      <View style={styles.blurBackground} />
      <View style={styles.darkOverlay1} />
      <View style={styles.darkOverlay2} />
      <View style={styles.darkOverlay3} />
      <View style={styles.darkOverlay4} />

      {/* Rotating Loader */}
      <Animated.Image
        source={ImageConstants.loaderImg}
        style={[
          styles.spinnerImage, 
          { transform: [{ rotate: rotateInterpolate }] }
        ]}
        resizeMode="contain"
      />
    </Animated.View>
  );
};

export default CustomLoader;

const styles = StyleSheet.create({
  loaderWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    backdropFilter: 'blur(10px)', // Web support
  },
  darkOverlay1: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  darkOverlay2: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10, 10, 10, 0.2)',
  },
  darkOverlay3: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  darkOverlay4: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 5, 5, 0.1)',
  },
  spinnerImage: {
    width: 60,
    height: 60,
    elevation: 15, // Android shadow - increased
    shadowColor: '#000', // iOS shadow
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    // Additional glow effect
    borderRadius: 30,
  },
});