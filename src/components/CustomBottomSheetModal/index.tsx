import React from 'react';
import {
  View,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import { DimensionConstants } from '../../constants/DimensionConstants';
import Separator from '../Separator';
import { SeparatorCss } from '../Separator/css/SeparatorCss';
import CustomText from '../CustomText/CustomText';
interface CustomBottomSheetModalProps {
  isVisible: boolean;
  onClose?: () => void;
  isCloseBtn?: boolean;
  renderItem?: (icon: JSX.Element) => JSX.Element;
  icon?: JSX.Element;
  title?: string;
  leftTitle?: string;
  separator?: boolean;
  titleStyle?: object;
  NoIndicator?: boolean;
  centertitle?: string;
  buttonTitle?: any;
  noOverlayColor?: boolean;
  isBlur?: boolean;
  backgroundColor?: string
  isCloseEnable?: boolean;
  containerStyles?:ViewStyle
}
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
// import { BlurView } from '@react-native-community/blur'; // Import BlurView
import { ViewStyle } from 'react-native-size-matters';

const CustomBottomSheetModal: React.FC<CustomBottomSheetModalProps> = ({
  isVisible,
  onClose,
  isCloseBtn = false,
  renderItem,
  icon,
  title,
  leftTitle,
  separator = true,
  titleStyle,
  NoIndicator,
  centertitle,
  noOverlayColor,
  isBlur = true,
  backgroundColor,
  isCloseEnable = false,
  containerStyles
}) => {
  const theme = useSelector((state: RootState) => state.theme.theme);

  const handlePress = () => {
    if (isCloseEnable) {
      console.log("hello");
    } else {
      if (onClose) {
        onClose();
      }
    }
  }

  const getModalData = () => <View style={styles.modalOverlay}>
    <View
      style={[
        styles.modalContent,
        containerStyles,
        { backgroundColor: backgroundColor ?? theme?.colors?.cardsColors },
      ]}>
      {!NoIndicator && (
        <TouchableOpacity onPress={onClose}>
          <View style={styles.divider} />
        </TouchableOpacity>
      )}

      <View style={styles.headerStyle}>
        {title && (
          <CustomText
            style={[
              styles?.titleColor,
              titleStyle,
              {
                color: theme?.colors?.titleTextColor,
                marginTop: DimensionConstants?.twenty,
              },
            ]}
            h22
            fontWeight="700">
            {title}
          </CustomText>
        )}

        {isCloseBtn && (
          <TouchableOpacity onPress={onClose}>{icon}</TouchableOpacity>
        )}
      </View>

      {separator && <Separator style={SeparatorCss.container} />}

      {renderItem ? renderItem(icon) : null}
    </View>
  </View>

  return (
    <Modal
      visible={isVisible}
      transparent={true} // Ensure the modal doesn't block the overlay
      animationType="slide"
      onRequestClose={onClose}>
      {
        isCloseEnable ?
          getModalData()
          :
          <TouchableWithoutFeedback >
            {getModalData()}
          </TouchableWithoutFeedback>
      }

    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject, // Make the blur fill the entire screen
  },
  titleColor: { color: '#000' },
  modalContent: {
    padding: DimensionConstants.twenty,
    borderTopLeftRadius: DimensionConstants.thirtyTwo,
    borderTopRightRadius: DimensionConstants.thirtyTwo,
    alignItems: 'center',
    position: 'relative',
  },
  dividerContainer: {
    flex: 1, // This ensures the divider takes the maximum available space
    justifyContent: 'center', // Centers the divider within the container
    alignItems: 'center',
  },
  divider: {
    width: DimensionConstants.eighty,
    height: DimensionConstants.four,
    backgroundColor: '#ccc',
    borderRadius: DimensionConstants.two,
  },
  headerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  },
  noIndicator: {
    flexDirection: 'row', // Aligns items in the same row
    alignItems: 'center',
    justifyContent: 'space-between', // Ensures divider and icon are on opposite sides
    width: '100%', // Takes full width
    paddingHorizontal: DimensionConstants.twenty, // Optional padding
  },
  closeButton: { alignItems: 'flex-end', width: '100%' },
  centerTitle: {
    flexDirection: 'row',
    justifyContent: 'center', // Center the "Expenses" text
    width: '100%',
  },
  leftTitle: {
    flexDirection: 'row',
    // Center the "Expenses" text
    width: '100%',
  },
});

export default CustomBottomSheetModal;
