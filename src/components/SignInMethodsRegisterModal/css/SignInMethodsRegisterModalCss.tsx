import { StyleSheet, Dimensions } from 'react-native';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Responsive height and width functions
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: hp(30),
    borderTopRightRadius: hp(30),
    paddingHorizontal: wp(24),
    marginTop: hp(208),
  },
  dragHandle: {
    width: wp(70),
    height: hp(5),
    backgroundColor: '#D9D9D9',
    borderRadius: hp(3),
    alignSelf: 'center',
    marginBottom: hp(44),
    marginTop: hp(16),
  },
  modalImage: {
    width: wp(115),
    height: hp(127),
    alignSelf: 'center',
    marginTop: hp(4),
    marginBottom:hp(20),
  },
  title: {
    fontSize: hp(28),
    fontWeight: 'bold',
    color: '#261800',
    textAlign: 'center',
    marginBottom: hp(8),
  },
  subtitle: {
    fontSize: hp(16),
    color: '#65554F',
    textAlign: 'center',
    marginTop:hp(2),
    marginBottom: hp(24),
    marginLeft:wp(20.5),
    marginRight:wp(20.5),
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: hp(20),
    borderWidth: 1,
    borderColor: '#F1F1F1',
    paddingVertical: hp(16),
    paddingHorizontal: wp(20),
    marginBottom: hp(12),
    shadowColor: '#6082B6',
    shadowOpacity: 0.5,
    shadowOffset: {width: 0, height: 4},
    shadowRadius: 15,
    elevation: 15,
  },
  optionText: {
    fontSize: hp(15),
    fontWeight: 'bold',
    color: '#332621',
    flex: 1,
  },
  doneButton: {
    backgroundColor: '#332621',
    paddingVertical: hp(18),
    borderRadius: hp(40),
    alignItems: 'center',
    marginBottom: hp(12),
  },
  doneText: {
    color: '#FFFFFF',
    fontSize: hp(16),
    fontWeight: 'bold',
  },
  skipButton: {
    backgroundColor: '#F7F7F7',
    paddingVertical: hp(18),
    borderRadius: hp(40),
    alignItems: 'center',
    marginBottom: hp(8),
  },
  skipText: {
    color: '#332621',
    fontSize: hp(16),
    fontWeight: 'bold',
  },
    toggleContainer: {
    width: 48,
    height: 26,
    borderRadius: 13,
    padding: 2,
    justifyContent: 'center',
  },
  knob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fff',
    position: 'absolute',
  },
    otpPromptContainer: {
  backgroundColor: '#FFF4E5',
  borderRadius: 10,
  padding: 12,
  borderColor: '#FFA726',
  borderWidth: 1,
  marginBottom: 12,
},

otpPromptText: {
  color: '#E65100',
  fontSize: 14,
  textAlign: 'center',
},

otpButtonYes: {
  backgroundColor: '#332621',
  paddingVertical: 8,
  paddingHorizontal: 24,
  borderRadius: 8,
},

otpButtonSkip: {
  backgroundColor: '#fff',
  borderColor: '#332621',
  borderWidth: 1.3,
  paddingVertical: 8,
  paddingHorizontal: 24,
  borderRadius: 8,
},

otpButtonText: {
  color: '#fff',
  fontWeight: 'bold',
},

otpSkipButtonText: {
  color: '#332621',
  fontWeight: 'bold',
},


});

export default styles;
