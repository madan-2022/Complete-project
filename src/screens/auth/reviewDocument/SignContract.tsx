import {
  Alert,
  StyleSheet,
  View,
  Text,
  Pressable,
  ScrollView,
  BackHandler,
} from 'react-native';
import React, { useState } from 'react';

import DocumentComponent from './DocumentComponent';
import CustomText from '../../../components/CustomText';
import { ColorConstants } from '../../../constants/ColorConstants';
import {
  DimensionConstants,
  height,
} from '../../../constants/DimensionConstants';
import { t } from 'i18next';
import MainContainer from '../../../components/MainContainer/MainContainer';
import LoanApplicationHeader from '../LoanApplicationFlow/loadApplicationHeader';
import { RootState } from '../../../redux/Store';
import { useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import OTPComponent from '../../../components/OTPComponent';
import BottomSheetModal from '../../../components/bottomSheetModal';
import RegisterModalStatus from '../../unAuth/registrationFlow/registerModalStatus';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import TickIcon from '../../../assets/icons/TickIcon';
import CustomButton from '../../../components/CustomButton';
import globalStyle from '../../../components/globalStyle';
import { ImageConstants } from '../../../constants/ImageConstants';
import CustomCheckbox from '../../../components/CustomCheckbox';

const SignContract = ({ handleBack }) => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  const [showError, setShowError] = useState(null);
  const [isOtp, setIsOtp] = useState<boolean>(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [signatureStatusModal, setSignatureStatusModal] =
    useState<boolean>(false);
  const [verificationCode, setVerificationCode] = useState('signatureStatus');

  const navigation = useNavigation();

  useFocusEffect(
    React.useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          handleBack();
          return true;
        },
      );

      return () => backHandler.remove();
    }, [handleBack]),
  );
  type FormValues = {
    acceptTerms: boolean;
    Rejection: string;
  };

  const {
    control,
    handleSubmit,
    watch,
    setError,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      acceptTerms: false,
      Rejection: '',
      agreement: false,
    },
  });

  const [viewedDocs, setViewedDocs] = useState<string[]>([]);

  const handleViewed = (docTitle: string) => {
    setViewedDocs(prev => [...new Set([...prev, docTitle])]);
  };
  const handleRejeaction = () => {
    Alert.alert(
      'Confirmation',
      'Are you sure you want to reject your Top-up finance contract?',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', onPress: () => setShowRejectionModal(true) },
      ],
      { cancelable: true },
    );
  };
  const isChecked = watch('acceptTerms');

  const handleOtpComplete = () => {
    setIsOtp(false);
    setSignatureStatusModal(!signatureStatusModal);
  };

  const handleAccept = () => {
    if (!isChecked) {
      setError('acceptTerms', {
        type: 'manual',
        message: t('Contract.checkBefore'),
      });
      return;  
    }

    setIsOtp(!isOtp);
  };

  const rejectionOptions = [
    'I have a better offer',
    'I changed my mind',
    'I no longer need the finance',
    'reason 4',
    'reason 5',
    'Other',
  ];

  const docOptions = [
    t('Contract.DigitalContract'),
    t('Contract.PromissoryNote'),
    t('Contract.FinanceSummary'),
    t('Contract.SimahConsent'),
    t('Contract.Diclaration'),
  ];

  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.aboveReject}>
            <CustomText h14 h14Style={{ color: ColorConstants.black }}>
              {t('Contract.ReviewBefore')}
            </CustomText>
            <View>
              <View>
                {docOptions.map(title => (
                  <DocumentComponent
                    key={title}
                    title={title}
                    viewed={viewedDocs.includes(title)}
                    onPress={() => {
                      navigation.navigate(
                        'DigitalContract' as never,
                        {
                          documentTitle: title,
                          onViewed: () => handleViewed(title),
                        } as never,
                      );
                    }}
                  />
                ))}
              </View>
            </View>
          </View>
          <CustomText
            h14
            h14Style={{ color: ColorConstants.red }}
            style={styles.rejectText}
            onPress={() => handleRejeaction()}
          >
            {t('Contract.RejectContract')}
          </CustomText>
        </View>
      </ScrollView>
      <View style={styles.footerDetails}>
        <CustomCheckbox
          name="agreement"
          control={control}
          label={t(
            'I have read all the documents above. By proceeding I agree to sign my contract digitally.',
          )}
        />

        <View style={styles.footer}>
          <CustomButton
            title="Save & Exit"
            style={[styles.button, { backgroundColor: '#F3F3F3' }]}
            textColor="#000"
          />
          <CustomButton
            title="Accept & Sign"
            style={styles.button}
            onPress={() => setCommodityFlag(true)}
          />
        </View>
      </View>

      <BottomSheetModal visible={isOtp} onClose={() => setIsOtp(!isOtp)}>
        <OTPComponent
          onComplete={() => handleOtpComplete()}
          title={t('create-account.otpTitle')}
          subTitle={t('create-account.otpSubTitle')}
          showError={showError}
        />
      </BottomSheetModal>
       <BottomSheetModal
        visible={signatureStatusModal}
        onClose={() => setSignatureStatusModal(!signatureStatusModal)}
        height={height / 2.5}
      >
        <RegisterModalStatus
          verificationCode={verificationCode}
          onClose={() => {
            setSignatureStatusModal(!signatureStatusModal);
            navigation.navigate('PromissoryNote' as never);
          }}
        />
      </BottomSheetModal>

      <BottomSheetModal
        visible={showRejectionModal}
        onClose={() => setShowRejectionModal(false)}
        height={550}
      >
        <CustomText h20 h20Style={styles.modalTitle}>
          Reason for rejection
        </CustomText>

        {rejectionOptions.map((option, index) => {
          const isSelected = watch('Rejection') === option;
          return (
            <Pressable
              key={index}
              onPress={() => setValue('Rejection', option)}
              style={[
                globalStyle.rowSpaceBetween,
                styles.rejectionOption,
                isSelected
                  ? styles.rejectionSelected
                  : styles.rejectionUnselected,
              ]}
            >
              <CustomText
                style={{
                  fontSize: DimensionConstants.sixteen,
                  color: isSelected ? ColorConstants.black : '#555',
                }}
              >
                {option}
              </CustomText>
              {isSelected && (
                <TickIcon
                  color="#FF9900"
                  width={DimensionConstants.sixteen}
                  height={DimensionConstants.fourteen}
                />
              )}
            </Pressable>
          );
        })}

        <CustomButton
          title="Reject"
          onPress={() => {
            setShowRejectionModal(false);
            navigation.navigate('CustomResponseScreen', {
              ImageShow: ImageConstants.SuccessResponseImage,
              heading: 'Top-up finance contract successfully rejected',
              btnText: 'Go Home',
              title: 'Application Status',
              urlTo: 'Dashboard',
            });
          }}
          disabled={!watch('Rejection')}
          style={[
            styles.rejectBtn,
            { backgroundColor: watch('Rejection') ? '#B00020' : '#FFA9A3' },
          ]}
        />

        <CustomButton
          title="Close"
          onPress={() => setShowRejectionModal(false)}
          style={styles.closeBtn}
          textColor="#333"
        />
      </BottomSheetModal>
    </View>
  );
};

export default SignContract;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: DimensionConstants.ten,
    paddingBottom: DimensionConstants.ten,
    flex: DimensionConstants.one,
    justifyContent: 'space-between',
  },
  aboveReject: {
    paddingTop: 10,
    paddingBottom: 30,
  },
  box: {
    backgroundColor: ColorConstants.white,
    marginTop: DimensionConstants.sixteen,
    borderRadius: DimensionConstants.twenty,
    padding: DimensionConstants.ten,
  },
  rejectText: {
    textAlign: 'center',
    textDecorationLine: 'underline',
    paddingBottom: 30,
  },
  errorText: {
    color: ColorConstants.red,
    fontSize: 12,
    marginTop: 4,
  },
  rejectContainer: {
    alignItems: 'center',
    marginTop: DimensionConstants.fifty,
    marginBottom: DimensionConstants.twenty,
  },

  modalTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: DimensionConstants.twenty,
    color: ColorConstants.black,
  },
  rejectionOption: {
    paddingVertical: DimensionConstants.fourteen,
    paddingHorizontal: DimensionConstants.ten,
    borderBottomWidth: DimensionConstants.one,
    borderBottomColor: ColorConstants.dividerGray,
  },
  rejectionSelected: {
    backgroundColor: ColorConstants.lightwhite,
  },
  rejectionUnselected: {
    backgroundColor: ColorConstants.iconWithoutSelect,
  },
  rejectBtn: {
    marginTop: DimensionConstants.twenty,
  },
  closeBtn: {
    backgroundColor: '#eee',
    marginTop: DimensionConstants.ten,
  },

  footerDetails: {
    padding: DimensionConstants.sixteen,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },

  footer: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-between',
  },
  button: {
    width: '44%',
    borderRadius: DimensionConstants.twentyFour,
    alignItems: 'center',
  },
});
