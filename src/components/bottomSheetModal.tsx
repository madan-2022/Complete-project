import React, { useRef, useEffect, ReactNode } from 'react';
import {
  Animated,
  Modal,
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  Pressable,
} from 'react-native';
import CustomLoader from './CustomLoader';
import { showToast } from '../utils/utils';
 
interface BottomSheetModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  height?: number;
  isLoaderEnable?: boolean;
  showOTPMisModal?: any;
}
 
const BottomSheetModal: React.FC<BottomSheetModalProps> = ({
  visible,
  onClose,
  children,
  height = 300,
  isLoaderEnable= false,
  showOTPMisModal 
}) => {
  const slideAnim = useRef<Animated.Value>(new Animated.Value(height)).current;
 
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: visible ? 0 : height,
      duration: visible ? 300 : 200,
      useNativeDriver: true,
    }).start();
  }, [visible, height, slideAnim]);
 
  return (
    <Modal transparent visible={visible} animationType="none">
      {
        isLoaderEnable && <CustomLoader/>
      }
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View
        style={[
          styles.sheet,
          {
            height,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Pressable style={styles.handle} />
        {children}
      </Animated.View>
    </Modal>
  );
};
 
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: '#00000088',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    zIndex: 10,
  },
  handle: {
    width: 40,
    height: 5,
    backgroundColor: '#ccc',
    borderRadius: 2.5,
    alignSelf: 'center',
    marginBottom: 10,
  },
});
 
export default BottomSheetModal;