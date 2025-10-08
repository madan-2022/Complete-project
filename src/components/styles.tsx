import { StyleSheet } from 'react-native';
export const styling = (theme: any) => {
  return StyleSheet.create({
    container: {
      marginVertical: 10,
      position: 'relative',
    },
    label: {
      position: 'absolute',
      // top: 6,
      left: 20,
      fontSize: 14,
      fontWeight: 400,
      color: '#4D4D4D',
      zIndex: 1,
    },
    input: {
      borderColor: '#000',
      color: theme?.darkText,
    },
    error: {
      borderColor: 'red',
    },
    disabled: {
      // backgroundColor: '#f0f0f0',
    },

    rightIcon: {
      width: '16%',
      maxHeight: 50,
      backgroundColor: '#F9F9F9',
      justifyContent: 'center',
      alignItems: 'center',
      borderTopLeftRadius: 20,
      borderBottomLeftRadius: 20,
      borderRightColor: '#CCCCCC',
      borderRightWidth: 1,
    },
  });
};
