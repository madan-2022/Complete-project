import { Dimensions } from 'react-native';
const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

export const onBoardingSlideData = [
  {
    id: 1,
    image: require('../../../assets/images/Phone.png'),
    title: 'onboarding.slide1.title',
    subtitle: 'onboarding.slide1.subtitle',
    imageStyle: { width: wp(116), height: hp(123) },
  },
  {
    id: 2,
    image: require('../../../assets/images/Flower.png'),
    title: 'onboarding.slide2.title',
    subtitle: 'onboarding.slide2.subtitle',
    imageStyle: { width: wp(63), height: hp(133) },
  },
  {
    id: 3,
    image: require('../../../assets/images/Star.png'),
    title: 'onboarding.slide3.title',
    subtitle: 'onboarding.slide3.subtitle',
    imageStyle: { width: wp(98), height: hp(113) },
  },
  {
    id: 4,
    image: require('../../../assets/images/Layer_1.png'),
    title: 'onboarding.slide4.title',
    subtitle: 'onboarding.slide4.subtitle',
    imageStyle: { width: wp(86), height: hp(123) },
  },
];
