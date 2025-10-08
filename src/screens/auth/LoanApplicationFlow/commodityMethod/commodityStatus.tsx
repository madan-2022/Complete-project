import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '../../../../components/CustomText';
import CustomButton from '../../../../components/CustomButton';

const CommodityStatus = ({ onClose }) => {
  return (
    <View style={styles.container}>
      <CustomText h24 h24Style={styles.title}>
        Are you sure you want to keep the commodity?
      </CustomText>

      <CustomText h15 h15Style={styles.subtitle}>
        Additional charges might apply. The delivery process might take a longer
        time. Once confirmed this action can’t be undone.
      </CustomText>

      <View style={styles.buttonContainer}>
        <CustomButton title="Confirm" style={styles.button} />

        <CustomButton
          title="Cancel"
          onPress={onClose}
          style={[styles.button, styles.outlineButton]}
          textColor="#000"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    color: '#1A1A1A',
    fontWeight: 700,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    color: '#65554F',
    marginBottom: 24,
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    borderRadius: 40,
    paddingVertical: 14,
    alignItems: 'center',
  },
  outlineButton: {
    backgroundColor: '#F3F3F3',
  },
});

export default CommodityStatus;
