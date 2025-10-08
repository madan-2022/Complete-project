import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  GestureResponderEvent,
  Dimensions,
  Modal,
} from 'react-native';
import styles from './css/SetPasswordCss';
import HeaderImage from '../../../components/HeaderImage';
import { useNavigation } from '@react-navigation/native';
import SignInMethodsModal from '../../../components/SignInMethodsRegisterModal/index'; // Adjust path accordingly
import BottomSheetModal from '../../../components/bottomSheetModal';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { ImageConstants } from '../../../constants/ImageConstants';
import CustomText from '../../../components/CustomText';
import { ColorConstants } from '../../../constants/ColorConstants';
import CustomButton from '../../../components/CustomButton';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

const SetPassword: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [password, setPassword] = useState<string>('');

  const [cifCreatedStatus, setCifCreatedStatus] = useState(false);

  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false); // ✅ Modal state

  const hasMinLength = password.length >= 8;
  const hasCapital = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*]/.test(password);
  const isValidPassword =
    hasMinLength && hasCapital && hasNumber && hasSpecialChar;
  const doPasswordsMatch =
    password === confirmPassword && confirmPassword.length > 0;

  const getTickStyle = (condition: boolean) => ({
    color: condition ? 'green' : '#888',
    fontWeight: 'bold' as const,
  });

  const onHelpPress = (event: GestureResponderEvent): void => {
    alert('Help clicked');
  };

  const onLanguagePress = (event: GestureResponderEvent): void => {
    alert('Language clicked');
  };

  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      {/* Blur view only when modal is visible */}
      {/* {modalVisible && (
        <BlurView  blurType="light" blurAmount={8} />
      )} */}

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.column}>
          <HeaderImage>
            <View style={styles.topIcons}>
              <TouchableOpacity onPress={onHelpPress}>
                <Image
                  source={{
                    uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IpKCfcNblS/jyzek3pa_expires_30_days.png',
                  }}
                  style={styles.icon}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={onLanguagePress}>
                <Image
                  source={{
                    uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IpKCfcNblS/txqcojbr_expires_30_days.png',
                  }}
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>
          </HeaderImage>
          <Image
            source={{
              uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IpKCfcNblS/fxsmktgu_expires_30_days.png',
            }}
            style={styles.absoluteImage}
          />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>Set Account Credentials</Text>
          <Text style={styles.subtitle}>ID number: 107373733</Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="ID / Email"
          value="107373733"
          editable={false}
        />

        {/* Password Field */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.inputPassword}
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Image
              source={{
                uri: showPassword
                  ? 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IpKCfcNblS/70bkz7yr_expires_30_days.png'
                  : 'https://th.bing.com/th/id/R.afb709f2b3b9140f3f8f33054b90c9a4?rik=OXdtYM3m2QF1IA&riu=http%3a%2f%2fgetdrawings.com%2ffree-icon-bw%2fpassword-eye-icon-6.png&ehk=9Rocn2N8r7CdACQfcn2Qz2FE1PIYIa%2faCMqOM4v5dzU%3d&risl=&pid=ImgRaw&r=0',
              }}
              style={styles.eyeIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={[
              styles.inputPassword,
              !isValidPassword && { backgroundColor: '#eee', color: '#aaa' },
            ]}
            placeholder="Confirm Password"
            placeholderTextColor="#999"
            secureTextEntry={true}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            editable={isValidPassword}
          />
          <View
            style={{
              width: wp(10),
              height: wp(10),
              borderRadius: wp(5),
              backgroundColor: doPasswordsMatch ? 'green' : '#888',
              marginLeft: wp(8),
            }}
          />
        </View>

        {/* Rules */}
        <View style={styles.rulesContainer}>
          <Text>
            <Text style={getTickStyle(hasMinLength)}>✓</Text> 8+ characters
            {'   '}
            <Text style={getTickStyle(hasCapital)}>✓</Text> 1 capital letter
            {'   '}
            <Text style={getTickStyle(hasNumber)}>✓</Text> 1 number{'\n'}
            <Text style={getTickStyle(hasSpecialChar)}>✓</Text> 1 special
            character (!@#)
          </Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={[
            styles.button,
            (!isValidPassword || !doPasswordsMatch) && styles.buttonDisabled,
          ]}
          disabled={!isValidPassword || !doPasswordsMatch}
          onPress={() => setModalVisible(true)} // ✅ show modal
        >
          <Text
            style={[
              styles.buttonText,
              (!isValidPassword || !doPasswordsMatch) &&
                styles.buttonTextDisabled,
            ]}
          >
            Continue →
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Sign In Methods Modal */}
      <SignInMethodsModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />

      <BottomSheetModal
        visible={cifCreatedStatus}
        onClose={() => setCifCreatedStatus(false)}
        height={DimensionConstants.fourFifty}
      >
        <View
          style={{
            alignSelf: 'center',
            marginTop: DimensionConstants.fifty,
            marginBottom: DimensionConstants?.thirty,
          }}
        >
          <Image
            source={ImageConstants?.applicationApproved}
            style={{ width: 84, height: 110 }}
          />
        </View>
        <View>
          <CustomText
            style={{
              fontSize: 25,
              fontWeight: '500',
              color: ColorConstants.black,
              textAlign: 'center',
              margin: DimensionConstants.twelve,
            }}
          >
            Your CIF created successfully
          </CustomText>
        </View>
        <View style={{ flex: 1 }} />
        <CustomButton
          title={'Continue'}
          style={{
            backgroundColor: ColorConstants.black,
            marginHorizontal: DimensionConstants.fifteen,
            marginBottom: DimensionConstants.five,
          }}
          onPress={()=>{}}
        />
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default SetPassword;
