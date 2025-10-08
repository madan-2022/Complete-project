import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import Spacing from '../../../../components/Spacing';
import CustomButton from '../../../../components/CustomButton';
import CustomText from '../../../../components/CustomText';
import { ImageConstants } from '../../../../constants/ImageConstants';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import HeaderImage from '../../../../components/HeaderImage';

const IvrCallingScreen: React.FC = () => {
  const [timer, setTimer] = useState(105);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const formatTime = () => {
    const mins = Math.floor(timer / 60);
    const secs = timer % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <HeaderImage />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.messageContainer}>
          <View style={styles.imageWrapper}>
            <Image
              source={ImageConstants.ivrIcon}
              style={styles.ivrImage}
              resizeMode="cover"
            />
          </View>

          <CustomText
            h26
            style={styles.titleText}
            accessible={true}
            accessibilityLabel="We will call you to confirm"
          >
            We will call you to confirm
          </CustomText>

          <View style={styles.extraDetails}>
            <Image source={ImageConstants.phoneBadge} />

            <Spacing height={DimensionConstants.two} />

            <CustomText h14 h14Style={{ color: '#261900' }}>
              We will call you shortly on{' '}
              <CustomText style={{ fontWeight: 700 }}>
                +966*** *** 234
              </CustomText>{' '}
              in order to confirm your Top-up finance offer.
            </CustomText>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton
          title={`Request Call Again (${formatTime()})`}
          onPress={() => {}}
          style={[timer > 0 ? styles.disabledButton : styles.activeButton]}
          disabled={timer > 0}
          textColor="#1A1A1A"
        />

        <Spacing height={DimensionConstants.ten} />

        <CustomButton
          title="Go Home"
          onPress={() => {}}
          style={[styles.button]}
          textStyle={styles.buttonTextContinue}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexGrow: 1,
  },
  messageContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  imageWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  ivrImage: {
    width: 206,
    height: 201,
    marginRight: 60,
  },
  titleText: {
    textAlign: 'center',
    color: 'black',
    fontWeight: '600',
    padding: 20,
  },

  extraDetails: {
    backgroundColor: '#FFF6E5',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 20,
    width: '100%',
    marginTop: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  footer: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#fff',

    shadowColor: '#332621',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 11,
    elevation: 11,
  },
  button: {
    paddingVertical: 12,
    marginVertical: 6,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonTextCancel: {
    color: 'black',
    fontWeight: '600',
  },
  buttonTextContinue: {
    color: 'white',
    fontWeight: '600',
  },

  disabledButton: {
    backgroundColor: '#F3F3F3',
    color: '#1A1A1A',
    opacity: 0.6,
  },
  activeButton: {
    backgroundColor: '#fff',
    opacity: 1,
  },
});

export default IvrCallingScreen;
