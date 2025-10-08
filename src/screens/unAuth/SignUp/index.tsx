import React, { useState, useRef } from 'react';
import {
  View,
  ScrollView,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { styles } from './css/SignUpCss';
import { useNavigation } from '@react-navigation/native';
import HeaderImage from '../../../components/HeaderImage';
// import OtpModal from '../../../components/OTPModal';
import CustomButton from '../../../components/CustomButton';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';
import {
  idNumberValidation,
  phoneValidation,
} from '../../../utils/Validations';
import DeviceInfo from 'react-native-device-info';

interface SignUpFormInputs {
  nationalId: string;
  phoneNumber: string;
}

export default function SignUp() {
  const [textInput4, onChangeTextInput4] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isOtpVisible, setOtpVisible] = useState(false);
  const { t } = useTranslation();
  const navigation = useNavigation();

  const [additionalOptions, setAdditionalOptions] = useState({
    termsConditions: false,
    personalizedInsights: false,
    dataSharing: false,
  });

  const [showError, setShowError] = useState(false);
  const otpRef = useRef<any>(null);

  const signUpSchema = Yup.object().shape({
    nationalId: idNumberValidation(t),
    phoneNumber: phoneValidation(t),
  });

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<SignUpFormInputs>({
    defaultValues: {
      nationalId: '',
      phoneNumber: '',
    },
    mode: 'onChange',
    resolver: yupResolver(signUpSchema),
  });
  const phoneNumber = watch('phoneNumber');

  const toggleDetails = () => setShowDetails(!showDetails);

  const toggleAdditionalOption = (option: keyof typeof additionalOptions) => {
    setAdditionalOptions(prev => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  const handleCreateAccount = async (data: SignUpFormInputs) => {
    try {
      const uniqueId = await DeviceInfo.getUniqueId();
      const ip = await DeviceInfo.getIpAddress();
      const location = null;

      // Added by h.singh
      function generateTransactionId(length = 10) {
        const min = Math.pow(10, length - 1);
        const max = Math.pow(10, length) - 1;
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      const payload = {
        mobileNumber: data.phoneNumber,
        nationalId: data.nationalId,
        transactionId: generateTransactionId(10).toString(), // Added by h.singh
        routingKey: 'signup',
        deviceId: uniqueId,
        latitude: location?.latitude || '',
        longitude: location?.longitude || '',
        ip: ip,
      };

      console.log('Sending signup payload:', payload);

      const response = await fetch(
        'http://192.168.154.246:8080/Dufaafinance/api/device-registration/initiate',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
      );

      const responseData = await response.json();
      console.log('99999999999999999999', responseData);

      if (responseData.statusCode == 200) {
        setOtpVisible(true);
      } else {
        throw new Error(responseData.statusMsg || 'Signup failed');
      }
    } catch (error) {
      console.error('Signup error:', error);
      setShowError(true);
      setTimeout(() => {
        otpRef.current?.clear?.();
        setShowError(false);
      }, 1000);
    }
  };

  return (
    <>
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          <HeaderImage>{/* Header Row */}</HeaderImage>

          <View style={styles.formContainer}>
            <View style={styles.nationalIdRow}>
              <Controller
                control={control}
                name="nationalId"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    placeholder={t('create-account.nationalId')}
                    value={value}
                    onChangeText={onChange}
                    style={styles.textInputNationalID}
                    placeholderTextColor="#A9A9A9"
                    keyboardType="number-pad"
                    maxLength={10}
                  />
                )}
              />
              {errors.nationalId && (
                <Text style={styles.errorText}>
                  {errors.nationalId.message}
                </Text>
              )}
            </View>

            <View>
              {/* Phone Input */}
              <View style={styles.phoneRow}>
                <TouchableOpacity style={styles.phoneCode}>
                  <Text style={styles.phoneCodeText}>+966</Text>
                </TouchableOpacity>
                <Controller
                  control={control}
                  name="phoneNumber"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      placeholder={t('create-account.mobilePlaceholder')}
                      value={value}
                      onChangeText={onChange}
                      style={styles.phoneInput}
                      placeholderTextColor="#A9A9A9"
                      keyboardType="number-pad"
                    />
                  )}
                />
              </View>
              {errors.phoneNumber && (
                <Text style={styles.errorText}>
                  {errors.phoneNumber.message}
                </Text>
              )}
            </View>

            {/* DOB Field */}
            <View style={styles.row}>
              <View style={styles.iconContainer}>
                <Image
                  source={require('../../../assets/images/calendar.png')}
                  resizeMode={'contain'}
                  style={styles.inputIcon}
                />
              </View>
              <TextInput
                placeholder={t('create-account.DateofBirth')}
                value={textInput4}
                onChangeText={onChangeTextInput4}
                style={styles.emailInput}
                placeholderTextColor="#A9A9A9"
              />
            </View>
          </View>

          {/* Terms & Conditions */}
          <View style={styles.termsContainer}>
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setAgreedToTerms(!agreedToTerms)}
            >
              <View
                style={[
                  styles.checkbox,
                  agreedToTerms && styles.checkboxChecked,
                ]}
              >
                {agreedToTerms && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.termsText}>
                I have read and agreed to the data privacy and Dufaa terms and
                conditions.{' '}
                <TouchableOpacity onPress={toggleDetails}>
                  <Text style={styles.viewDetailsText}>
                    {showDetails ? 'Less details' : 'View details'}{' '}
                    {showDetails ? '▲' : '▼'}
                  </Text>
                </TouchableOpacity>
              </Text>
            </TouchableOpacity>

            {showDetails && (
              <View style={styles.detailsContainer}>
                {(
                  [
                    'termsConditions',
                    'personalizedInsights',
                    'dataSharing',
                  ] as const
                ).map(key => (
                  <TouchableOpacity
                    key={key}
                    style={styles.checkboxRow}
                    onPress={() => toggleAdditionalOption(key)}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        additionalOptions[key] && styles.checkboxChecked,
                      ]}
                    >
                      {additionalOptions[key] && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </View>
                    <Text style={styles.detailText}>
                      {/* Add relevant text for each option here */}
                      {key === 'termsConditions'
                        ? 'I agree to the Terms & Conditions and Privacy notice.'
                        : key === 'personalizedInsights'
                        ? 'Keep me updated with personalized insights and offers.'
                        : 'I authorize Dufaa to share my data within Bank Al Bilad.'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
          <View style={{ flex: 1 }} />
          <TouchableOpacity style={styles.nextButtonsContainer}>
            <CustomButton
              title="Create Account ->"
              onPress={handleSubmit(handleCreateAccount)}
              disabled={!(isValid && agreedToTerms)}
              style={{
                opacity: isValid && agreedToTerms ? 1 : 0.5,
              }}
            />
          </TouchableOpacity>

          <View style={styles.signInContainer}>
            <Text style={styles.signInText}>
              Already have an account?{' '}
              <Text style={styles.signInLink}>Sign in</Text>
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* <OtpModal visible={isOtpVisible} onClose={() => setOtpVisible(false)} phoneNumber={phoneNumber}/> */}
    </>
  );
}
