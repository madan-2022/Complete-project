import React from 'react';
import {
  SafeAreaView,
  ImageBackground,
  StyleSheet,
  View,
  Text,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomHeaderImage() {
  const insets = useSafeAreaInsets();
  const HEADER_HEIGHT = 200; // your desired header height

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safeArea,
        { height: HEADER_HEIGHT + insets.top, paddingTop: insets.top },
      ]}
    >
      <ImageBackground
        source={{
          uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IFx9LFK9HC/yfelveul_expires_30_days.png',
        }}
        style={styles.image}
        resizeMode="cover"
      >
        {/* Any overlay content goes here */}
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    position: 'absolute',
    width: '100%',
    top: 0,
    left: 0,
    right: 0,
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
    // if you want “Save a Review” inside:
    justifyContent: 'flex-end',
    padding: 16,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
