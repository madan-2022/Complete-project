import React from 'react';
import { View, StyleSheet, Modal, Platform } from 'react-native';
import CustomText from '../CustomText';
import CustomButton from '../CustomButton';
import { DimensionConstants } from '../../constants/DimensionConstants';
import { ColorConstants } from '../../constants/ColorConstants';

interface Props {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const CustomCentralModal: React.FC<Props> = ({
  visible,
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <CustomText h18 h18Style={styles.title}>
            Confirmation
          </CustomText>
          <CustomText h15 h15Style={styles.message}>
            Are you sure you want to go back?
          </CustomText>
          <View style={styles.buttonRow}>
            <CustomButton
              title="No"
              onPress={onCancel}
              textColor="black"
              style={[styles.button, styles.noButton]}
              transparent
            />
            <CustomButton
              title="Yes"
              onPress={onConfirm}
              style={styles.button}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: DimensionConstants.twenty,
  },
  container: {
    width: '90%',
    backgroundColor: ColorConstants.white,
    borderRadius: DimensionConstants.ten,
    padding: DimensionConstants.sixteen,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  title: {
    fontWeight: '700',
    color: ColorConstants.black,
    textAlign: 'center',
    marginBottom: DimensionConstants.ten,
  },
  message: {
    textAlign: 'center',
    marginBottom: DimensionConstants.twenty,
    color: ColorConstants.gray,
    fontWeight: '700',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    flex: 1,
    marginHorizontal: DimensionConstants.five,
    borderRadius: DimensionConstants.twentyFour,
    height: 40,
  },
  noButton: {
    backgroundColor: ColorConstants.dividerGray,
  },
});

export default CustomCentralModal;
