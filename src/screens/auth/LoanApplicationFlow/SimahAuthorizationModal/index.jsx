import React, { useState } from 'react';
import {
  Modal,
  View,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import CustomCheckbox from '../../../../components/CustomCheckbox';
import CustomButton from '../../../../components/CustomButton';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next'; // ✅ added
import { useDispatch, useSelector } from 'react-redux';
import CreateLoanService from '../CreateLoanService';
import {
  setApplicationDetails,
  setEmploymentDetails,
} from '../createLoanSlice';
import BottomSheetModal from '../../../../components/bottomSheetModal';
import SetPasscodeContent from '../../../unAuth/registrationFlow/setPassword/signInMethods/SetPasscodeContent';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import SIMAHLogo from '../../../../assets/images/SIMAHLogo';
import CustomText from '../../../../components/CustomText';
import CustomLoader from '../../../../components/CustomLoader';
import { ImageConstants } from '../../../../constants/ImageConstants';

const SimahAuthorizationModal = ({ visible, onClose, onConfirm }) => {
  const data = useSelector((state: any) => state?.createLoan?.loanData);

  const [disclaimerExpanded, setDisclaimerExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isErrorStatus, setIsErrorStatus] = useState('');

  const [isChecked, setIsChecked] = useState(false);

  const applicationNo = useSelector(state => state.createLoan.applicationNo);

  const { t } = useTranslation(); // ✅ added

  const fullDisclaimerText = t('simahModal.fullDisclaimer');
  const [showModal, setShowModal] = useState(false);
  const dispatch = useDispatch();

  const { control, watch } = useForm();

  const submitWorkItem = async () => {
    setIsLoading(true);

    const payload = {
      channelId: '',
      transactionID: '',
      language: '',
      apiName: 'createProcessId',
      request: {
        channel: '',
        timestamp: '',
        ...data,
      },
    };

    console.log('this is my payload', payload);

    try {
      const reponse = await CreateLoanService.createWorkItem(payload);

      setIsLoading(false);

      console.log('reponse?.data?.statusCode', reponse?.data);

      console.log(
        'reponse?.data?.statusCode',
        typeof reponse?.data?.statusCode,
      );

      if (reponse?.data?.statusCode === '200') {
        dispatch(
          setApplicationDetails(reponse?.data?.response?.application_no),
        );
        dispatch(
          setEmploymentDetails(reponse?.data?.response?.employmentDetails),
        );
        setShowModal(true);
      } else {
        setIsErrorStatus('Something went wrong. Please try again later.');
        setShowModal(false);
      }
    } catch (err) {
      console.log('err', err);
      setIsErrorStatus('Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      {isLoading && <CustomLoader />}

      <View style={styles.overlay}>
        <Pressable style={styles.background} onPress={onClose} />

        <View style={styles.modalContainer(disclaimerExpanded)}>
          <View style={styles.modalHandle} />
          {/* 
<          <Image
            source={{
              uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IFx9LFK9HC/kk2q6pko_expires_30_days.png',
            }}
            resizeMode="stretch"
            style={styles.modalImage}
          /> */}
  <View style={{alignItems:"center",justifyContent:"center"}}>
<Image source={ImageConstants.simahIcon}  style={{height:100,width:100,resizeMode:"contain"}}/>
          </View>
          <Text style={styles.modalTitle}>{t('simahModal.title')}</Text>

          <View style={{ alignSelf: 'stretch', marginBottom: 32 }}>
            <View style={{ alignItems: 'flex-start', marginBottom: 28 }}>
              <Text style={styles.modalDescription}>
                {t('simahModal.description')}
              </Text>

              <TouchableOpacity
                onPress={() => setDisclaimerExpanded(!disclaimerExpanded)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginLeft: 4,
                }}
              >
                <Text style={styles.readDisclaimer}>
                  {disclaimerExpanded
                    ? t('simahModal.hideDisclaimer')
                    : t('simahModal.readDisclaimer')}
                </Text>
                <Image
                  source={disclaimerExpanded?ImageConstants.upward:ImageConstants.downImg}
                  resizeMode="stretch"
                  style={{ width: 15, height: 10,color:"#6B5121" }}
                />
              </TouchableOpacity>

              {disclaimerExpanded && (
                <ScrollView style={styles.disclaimerBox}>
                  <Text style={styles.disclaimerText}>
                    {fullDisclaimerText}
                  </Text>
                </ScrollView>
              )}
            </View>

            <CustomCheckbox
              name="acceptTerms"
              control={control}
              value={isChecked}
              onValueChange={setIsChecked}
              label={
                <Text style={{ color: '#333', fontSize: 14 }}>
                  {t('simahModal.checkboxLabel')}
                </Text>
              }
              rules={{ required: t('simahModal.validation') }}
            />
          </View>

          <CustomButton
            title={
              <>
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <CustomText
                    h14
                    color={watch('acceptTerms')?"#fff":'#6B5121'}
                    h14Style={{ fontWeight: '700' }}
                  >
                    {t('simahModal.button')}
                  </CustomText>
                )}
              </>
            }
          
            onPress={() => submitWorkItem()}
            disabled={!watch('acceptTerms')}
            style={{ marginTop: 24 }}
          />
        </View>
      </View>

      <BottomSheetModal
        visible={showModal}
        onClose={() => {
          navigation.goBack();
          setTimeout(() => {
            setShowModal(false);
          }, 1000);
        }}
        height={DimensionConstants.fourHundred}
      >
        <SetPasscodeContent
          content={
            isErrorStatus ||
            'Application Created Successfully' + ' ' + applicationNo
          }
          onClose={() => {
            setTimeout(() => {
              if (onConfirm && !isErrorStatus) {
                onConfirm();
                onClose();
              }
            }, 1000);
            setShowModal(false);
          }}
          isError={isErrorStatus}
        />
      </BottomSheetModal>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  background: {
    flex: 1,
  },
  modalContainer: expanded => ({
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    paddingBottom: 42,
    paddingHorizontal: 20,
    minHeight: expanded ? 500 : 350,
  }),
  modalHandle: {
    width: 68,
    height: 3,
    backgroundColor: '#D9D9D9',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 45,
  },
  modalImage: {
    width: 140,
    height: 150,
    alignSelf: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: '#332621',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalDescription: {
    color: '#1A1A1A',
    fontSize: 15,
    marginBottom: 8,
    marginHorizontal: 4,
  },
  readDisclaimer: {
    color: '#BD5100',
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 5,
  },
  disclaimerBox: {
    marginTop: 10,
    maxHeight: 100,
    paddingHorizontal: 8,
  },
  disclaimerText: {
    fontSize: 14,
    color: '#4A4A4A',
    lineHeight: 20,
  },
});

export default SimahAuthorizationModal;
