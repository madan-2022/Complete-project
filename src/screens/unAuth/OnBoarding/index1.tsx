import {
  SafeAreaView,
  View,
  ImageBackground,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../../navigation/types';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {styles} from './css/OnBoardingCss';
import HeaderImage from '../../../components/HeaderImage';
import SmallIcon from '../../../components/SmallIcon';
import CustomButton from '../../../components/CustomButton';


const OnBoarding = () => {
    type NavigationProp = NativeStackNavigationProp<
      RootStackParamList,
      'SignUp'
    >;
    const navigation = useNavigation<NavigationProp>();
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
<HeaderImage>
  <View style={styles.headerTopRow}>
    <SmallIcon uri="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IFx9LFK9HC/jvzaqask_expires_30_days.png"
    />
    <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
      <Text style={styles.skipText}>Skip</Text>
    </TouchableOpacity>
  </View>
</HeaderImage>

 <View style={styles.OnBoardingIllustration}>
        <Image
          source={require('../../../assets/images/OnboardingBoxImage.png')}
          resizeMode="contain"
          style={styles.mainImage}
        />
</View>
        {/* Title & subtitle */}
        <View style={styles.introSection}>
          <Text style={styles.title}>Financing made simple</Text>
          <Text style={styles.description}>
            Dufaa is here to help you get what you need, exactly when you need
          </Text>
        </View>
{/* <View style={{flex: 1}} /> */}
        {/* Progress indicator */}
        <View style={styles.progressDots}>
          <View style={styles.activeDot} />
          <View style={styles.inactiveDot} />
          <View style={styles.inactiveDot} />
          <View style={styles.inactiveDot} />
        </View>

        <View style={styles.nextButtonsContainer}>
<CustomButton title='Next' onPress={() => navigation.navigate('SignUp')}/>
        </View>
      </View>
    </ScrollView>
  );
};

export default OnBoarding;
