import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  BackHandler,
  Text,
} from 'react-native';
import CustomText from '../../../../components/CustomText';
import CustomRadioButton from '../../../../components/CustomRadioButton';
import {
  DimensionConstants,
  height,
} from '../../../../constants/DimensionConstants';
import { ColorConstants } from '../../../../constants/ColorConstants';
import CustomButton from '../../../../components/CustomButton';
import Spacing from '../../../../components/Spacing';
import DeleteIcon from '../../../../assets/icons/DeleteIcon';
import TickIcon from '../../../../assets/icons/TickIcon';
import UploadFileIcon from '../../../../assets/icons/UploadFileICon';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import CustomInput, { INPUT_TYPE } from '../../../../components/customInput';
import { useForm } from 'react-hook-form';
import {
  convertToBase64,
  extractKeyVal,
  getCurrencyIcon,
  getMimeType,
  pickDocument,
  showToast,
} from '../../../../utils/utils';
import api from '../../LoanApplicationFlow/CreateLoanService';
import { useSelector } from 'react-redux';
import { customMdnOption } from '../../../../utils/customMdnOption';
import CreateLoanService from '../../LoanApplicationFlow/CreateLoanService';
import CustomDatePicker from '../../../../components/FormComponent/customDatePicker';
import moment from 'moment';
import CustomLoader from '../../../../components/CustomLoader';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import BottomSheetModal from '../../../../components/bottomSheetModal';
import RegisterModalStatus from '../../../unAuth/registrationFlow/registerModalStatus';
import CustomModal from '../../../../components/CustomModal';
import CustomCentralModal from '../../../../components/CustomCentralModal';

interface Props {
  handleBack: () => void;
}

const IncomeDetails: React.FC<Props> = ({
  handleBack,
  setIsLoading,
}: Props) => {
  const mdmPayload = useSelector((state: any) => state.mdm);

  const [uploadedDocs, setUploadedDocs] = useState({});

  const navigation = useNavigation();

  const [showGregorianPicker, setShowGregorianPicker] = useState('');
  const [showGoBackPreventModal, setShowGoBackPreventModal] = useState(false);
  const expensesSummary = useSelector(
    (state: any) => state.createLoan.employmentDetails,
  );

  const [state, setState] = useState(
    expensesSummary?.netSalary === undefined || expensesSummary?.netSalary <= 0
      ? 'second'
      : 'first',
  );

  const persInfo = useSelector(
    (state: any) => state.createLoan.loanData.personal_information,
  );

  const extraDetails = useSelector(
    (state: any) => state.createLoan.extraPersonalDetails,
  );

  const extraInformation = useSelector(
    (state: any) => state.createLoan.loanData,
  );
console.log('Personal Info from API:' , extraInformation.personal_information)
console.log('Personal Info from Personal Info Screen:', persInfo);
  useFocusEffect(
    React.useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          setShowGoBackPreventModal(true);
          // handleBack();
          return true;
        },
      );

      return () => backHandler.remove();
    }, [handleBack]),
  );

  const workStatus = customMdnOption('workStatus', mdmPayload, 'en');

  const employementSector = customMdnOption(
    'employmentSector',
    mdmPayload,
    'en',
  );

  const rankOption = customMdnOption('rank', mdmPayload, 'en');

  const occupation = customMdnOption('occupation', mdmPayload, 'en');
  console.log("sector:", employementSector)
  console.log("occupation:",occupation)
  const employement = extractKeyVal(
    employementSector.options,
    persInfo?.employeement_sector,
  );

  const occupatn = extractKeyVal(occupation.options, persInfo?.occupation);
  const rank = extractKeyVal(rankOption.options, persInfo?.rank);
  console.log("sector:", employement)
  console.log("occupation:",occupatn)

  const incomeDetails = [
    {
      label: 'Work status',
      value: persInfo?.work_status ? 'EMPLOYED' : 'RETIRED',
    },
    { label: 'Employment sector', value: employement },
    {
      label: 'Occupation',
      value: employement === 'Military'?false:persInfo?.work_status === false ? false : occupatn,
    },
    {
      label: 'Employer Name',
      value: expensesSummary?.employeeNameEn || false,
    },
    {
      label: 'Date of joining',
      value: expensesSummary?.dateOfjoining || false,
      isLastRow: true,
    },
    { label: 'Rank', value: employement === 'Military' ? rank : false },
  ];
console.log(rank,"jfkdjkfjkfjkjfkj",employement)


const validationSchema = Yup.object().shape({
  employerName: Yup.string().when([], {
    is: () => !expensesSummary?.employeeNameEn,
    then: () => Yup.string().required('Employer Name is required'),
    otherwise: () => Yup.string()
  }),
  dateofBirth: Yup.string().when([], {
    is: () => !expensesSummary?.dateOfjoining, 
    then: () => Yup.string().required('Date of Birth is required'),
    otherwise: () => Yup.string()
  }),
  enterAmount: Yup.number().when([], {
    is: () => state === 'second', 
    then: () => Yup.number().required('Amount is required').min(1, 'Amount must be greater than 0'),
    otherwise: () => Yup.number()
  }),
});

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    defaultValues: {
      employerName: expensesSummary?.employeeNameEn || '',
      dateofBirth: '',
      enterAmount: 0,
    },
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
  });

  const applicationNo = useSelector(
    (state: any) => state.createLoan.applicationNo,
  );

  const UplaodPdfData = async (
    base64,
    name,
    fileType,
    fileName,
    documentObj,
  ) => {
    setIsLoading(true);

    const payload = {
      base64Data: base64,
      docCode: documentObj?.documentid,
      docName: documentObj?.dmsname,
      applicationNo: applicationNo,
      fileType: fileType,
    };

    console.log('payload', payload);

    try {
      const response = await api.uploadDocumnent(payload);

      setIsLoading(false);

      setUploadedDocs(prev => ({ ...prev, [documentObj?.dmsname]: fileName }));

      showToast('Document uploaded successfully', 'success');
    } catch (error: any) {
      setIsLoading(false);
      console.log('error==>', error?.response);

      showToast('Error uploading document', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const uploadDocumentss = async documentObj => {
    try {
      const result = await pickDocument();

      if (!result?.localUri) return;

      const fileName = result.localUri.split('/').pop();
      const base64Data = await convertToBase64(result.localUri);
      const mimeType = getMimeType(result.localUri);
      const fileType = mimeType?.split('/')[1];

      const base64DataUri = `data:${mimeType};base64,${base64Data}`;

      await UplaodPdfData(
        base64Data,
        fileName,
        fileType,
        fileName,
        documentObj,
      );
    } catch (err) {
      console.error('Error uploading document:', err?.response?.data);
      // showToast('Error uploading document', 'error');
    }
  };

  const removeDocument = (dmsname: string) => {
    setUploadedDocs(prev => {
      const copy = { ...prev };
      delete copy[dmsname];
      return copy;
    });
  };

  const submitDetails = async data => {
    setIsLoading(true);
    let updateData: Record<string, any> = {};

    const hasAnyDoc = !!(
      uploadedDocs?.Salary_Certificate ||
      uploadedDocs?.Bank_Statementument ||
      uploadedDocs?.Ceritifcate_of_Employment_History_and_Wages
    );

    const appData = state === 'second' ? (hasAnyDoc ? 'Y' : 'N') : 'N';

    if (state === 'second' && data?.enterAmount) {
      updateData = {};
      updateData = {
        enterAmount: data.enterAmount,
      };
    }

    if (data?.dateofBirth) {
      updateData.dateofBirth = moment(data.dateofBirth).format('YYYY-MM-DD');
    }

    if (data?.employerName) {
      updateData.employerName = data.employerName;
    }

    const updateDateOfjoining =
      expensesSummary?.dateOfjoining || updateData?.dateofBirth;

    const updateEmployeeNameEn =
      expensesSummary?.employeeNameEn || updateData?.employerName;

    const netSalary = expensesSummary?.netSalary || updateData?.enterAmount;

    const employmentDetails = {
      ...expensesSummary,
      dateOfjoining: updateDateOfjoining,
      employeeNameEn: updateEmployeeNameEn,
      netSalary: netSalary,
    };

    const { onboarding, ...rest } = extraInformation;

    const { productCode, requestedLoanAmount, tenure, ...cleanedOnboarding } =
      onboarding || {};

    const payload = {
      channelId: '',
      transactionID: '',
      language: '',
      apiName: 'updateProcessData',
      request: {
        channel: '',
        timestamp: '',
        isDocumentUploaded: appData,
        ...rest,
        onboarding: cleanedOnboarding,
        processId: applicationNo,
        employmentDetails,
      },
    };

    try {
      const result = await CreateLoanService.updateWorkItem(payload);

      setIsLoading(false);
      navigation.navigate('ApplicationReview');
    } catch (err) {
      console.log('err', err?.response?.data);
      setIsLoading(false);
      showToast("Something went wrong, please try again later'", 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const documentArray = [
    {
      sno: 4,
      documentname_en_us: 'Salary Certificate',
      documenttypeid: 'DT3',
      documentid: 'D107',
      dmsname: 'Salary_Certificate',
      isactive: true,
      documentname_ar_sa: 'شهادة الراتب',
    },
    {
      sno: 15,
      documentname_en_us: 'Bank Statement',
      documenttypeid: 'DT3',
      documentid: 'D119',
      dmsname: 'Bank_Statement',
      isactive: true,
      documentname_ar_sa: 'كشف حساب بنكي',
    },
    {
      sno: 48,
      documentname_en_us: 'Ceritifcate of Employment History and Wages',
      documenttypeid: 'DT5',
      documentid: 'D152',
      dmsname: 'Ceritifcate_of_Employment_History_and_Wages',
      isactive: true,
      documentname_ar_sa: 'شهادة مدد وأجور مشترك',
    },
  ];
console.log(expensesSummary?.dateOfjoining,"dshjdhdsdj")
  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <Spacing height={10} />

        <View style={[styles.column]}>
          {incomeDetails
            ?.filter(item => item.value)
            ?.map(
              (item, index) =>
                item.value && (
                  <View
                    key={index}
                    style={item.isLastRow ? styles.row2 : styles.row}
                  >
                    <CustomText style={styles.text}>{item.label}</CustomText>
                    <CustomText style={styles.text2}>{item.value}</CustomText>
                  </View>
                ),
            )}

          {!expensesSummary?.employeeNameEn && (
            <View
              style={[
                styles.row,
                {
                  alignItems: 'center',
                  paddingVertical: DimensionConstants.zero,
                },
              ]}
            >
              <CustomText h14 style={[styles.text, { paddingVertical: 0 }]}>
                {'Employer Name'}
              </CustomText>
              <View style={{ width: '50%' }}>
                <CustomInput
                  name="employerName"
                  control={control}
                  valueType="TEXT"
                  height={40}
                  label={''}
                />
              </View>
            </View>
          )}

         {!expensesSummary?.dateOfjoining &&<View
            style={[
              styles.row,
              {
                alignItems: 'center',
                paddingVertical: DimensionConstants.zero,
              },
            ]}
          >
            <CustomText h14 style={[styles.text, { paddingVertical: 0 }]}>
              {'Date of Joining'}
            </CustomText>
            <View style={{ width: '42%' }}>
              <CustomDatePicker
                name="dateofBirth"
                control={control}
                label={''}
                onPress={() => setShowGregorianPicker(true)}
                isVisible={showGregorianPicker}
                setIsVisible={setShowGregorianPicker}
                  datePickerProps={{
    maximumDate: new Date(), // enforce here if not hardcoded inside component
  }}
              />
            </View>
          </View>}
        </View>

        <View style={styles.column}>
          <View style={styles.row3}>
            <CustomText style={styles.text}>{'Salary'}</CustomText>
            <CustomText style={styles.text2}>
              {' '}
              {getCurrencyIcon(13)} {expensesSummary?.netSalary || 0.0}
            </CustomText>
          </View>

          <View style={styles.salaryBlock}>
            <View style={styles.column2}>
              <View
                style={{
                  borderWidth: 1,
                  padding: 5,
                  borderRadius: 12,
                  borderColor: ColorConstants.lightGray,
                  borderTopColor:
                    state == 'first'
                      ? ColorConstants.progressOrange
                      : ColorConstants.lightGray,
                  borderTopWidth: 1.5,
                }}
              >
                <View
                  style={[
                    styles.row4,
                    { marginHorizontal: DimensionConstants.ten },
                  ]}
                >
                  <CustomRadioButton
                    onChange={() => {
                      setState('first');
                    }}
                    selected={state == 'first' ? true : false}
                  />
                  <CustomText style={styles.text3}>
                    {'I approve that this is my salary indeed'}
                  </CustomText>
                </View>
              </View>
              <Spacing height={DimensionConstants.fifteen} />
              <View
                style={{
                  borderWidth: 1,
                  padding: 5,
                  borderRadius: 12,
                  borderColor: ColorConstants.lightGray,
                  borderTopColor:
                    state == 'second'
                      ? ColorConstants.progressOrange
                      : ColorConstants.lightGray,
                  borderTopWidth: 1.5,
                  padding: 10,
                }}
              >
                <View
                  style={[
                    styles.row5,
                    { marginHorizontal: DimensionConstants.ten },
                  ]}
                >
                  <CustomRadioButton
                    onChange={() => {
                      setState('second');
                    }}
                    selected={state == 'second' ? true : false}
                  />
                  <CustomText style={styles.text3}>
                    {
                      'I disapprove, allow me to upload a salary certificate to get reviewed'
                    }
                  </CustomText>
                </View>

                {state === 'second' && (
                  <>
                    <Spacing height={DimensionConstants.ten} />
                    <View
                      style={{
                        width: DimensionConstants.twoFifty,
                        height: DimensionConstants.one,
                        backgroundColor: ColorConstants.dividerGray,
                        alignSelf: 'center',
                      }}
                    />
                    <Spacing height={DimensionConstants.five} />
                  </>
                )}
                {state === 'second' && (
                  <View style={styles.column3}>
                    <View
                      style={{
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderRadius: DimensionConstants.ten,
                        padding: DimensionConstants.five,
                      }}
                    >
                      <View
                        style={{
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: DimensionConstants.four,
                        }}
                      >
                        <CustomInput
                          name="enterAmount"
                          show={true}
                          control={control}
                          // placeholder="Enter Your Actual Salary(Required)"
                          valueType={INPUT_TYPE.AMOUNT}
                          height={36}
                          // isMandatory
                          isErrorEnable
                          maxLength={7}
                        />

                        <View>
                          {documentArray.map(doc => (
                            <View key={doc.documentid}>
                              {uploadedDocs[doc.dmsname] && (
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    borderWidth: DimensionConstants.one,
                                    borderColor: ColorConstants.lightGray,
                                    borderRadius: DimensionConstants.ten,
                                    padding: DimensionConstants.five,
                                    backgroundColor: ColorConstants.dividerGray,
                                    marginHorizontal: 20,
                                    marginTop: 20,
                                    marginBottom: 20,
                                  }}
                                >
                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      padding: DimensionConstants.four,
                                    }}
                                  >
                                    <TickIcon color={ColorConstants.midGreen} />
                                    <Spacing width={DimensionConstants.five} />
                                    <CustomText style={styles.text5}>
                                      {uploadedDocs[doc.dmsname]}
                                    </CustomText>
                                  </View>
                                  <TouchableOpacity
                                    onPress={() => removeDocument(doc.dmsname)}
                                  >
                                    <DeleteIcon
                                      width={DimensionConstants.eighteen}
                                      height={DimensionConstants.eighteen}
                                      color={ColorConstants.gray}
                                    />
                                  </TouchableOpacity>
                                </View>
                              )}

                              <View style={{ marginHorizontal: 14 }}>
                                <View style={styles.row6}>
                                  <UploadFileIcon
                                    color={ColorConstants.orangeText}
                                  />
                                  <CustomText
                                    onPress={() => uploadDocumentss(doc)}
                                    style={styles.text6}
                                  >
                                    {`Upload ${doc.documentname_en_us}${
                                      doc.documentname_en_us ===
                                      'Salary Certificate'
                                        ? ' (Required)'
                                        : ''
                                    }`}
                                  </CustomText>
                                </View>

                                {doc.dmsname === 'Salary_Certificate' && (
                                  <CustomText style={styles.text7}>
                                    - Should not be older than 30 days{'\n'}-
                                    Show your company name and contact details
                                    {'\n'}- Show a comprehensive breakdown of
                                    your salary
                                    {'\n'}- Should be signed by HR or equivalent
                                  </CustomText>
                                )}

                                {doc.dmsname === 'Bank_Statement' && (
                                  <CustomText style={styles.text7}>
                                    - Should show last 3 months of salary
                                    transactions{'\n'}- Should be authenticated
                                    or include a QR code
                                  </CustomText>
                                )}
                              </View>
                            </View>
                          ))}
                        </View>
                      </View>
                    </View>
                  </View>
                )}
              </View>
            </View>
          </View>
        </View>
        <Spacing height={100} />
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton
          title="Cancel"
          onPress={handleBack}
          transparent
          style={styles.button}
        />
        <CustomButton
          title="Continue"
          onPress={handleSubmit(submitDetails)}
          style={styles.button}
          disabled={state === 'second' && !uploadedDocs?.Salary_Certificate}
        />
      </View>
      {/* this will show modal to the user option to go back */}
      <CustomCentralModal
        visible={showGoBackPreventModal}
        onCancel={() => setShowGoBackPreventModal(false)}
        onConfirm={() => {
          setShowGoBackPreventModal(false);
          navigation.navigate('Dashboard' as never);
        }}
      />
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorConstants.dividerGray,
  },
  scrollView: {
    flex: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    padding: DimensionConstants.sixteen,
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  button: {
    flex: 1,
    paddingVertical: DimensionConstants.twelve,
    marginHorizontal: DimensionConstants.four,
    borderRadius: DimensionConstants.twentyFour,
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
    paddingHorizontal: DimensionConstants.fourteen,
    marginHorizontal: DimensionConstants.sixteen,
    marginBottom: DimensionConstants.fifteen,
    borderRadius: DimensionConstants.fifteen,
    backgroundColor: ColorConstants.white,
    paddingBottom: DimensionConstants.ten,
    paddingTop: DimensionConstants.ten,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: DimensionConstants.seven,
  },
  row2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: DimensionConstants.eight,
  },
  row3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: DimensionConstants.eight,
  },
  row4: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: DimensionConstants.ten,
  },
  row5: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: DimensionConstants.ten,
  },
  row6: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: DimensionConstants.eight,
    paddingHorizontal: DimensionConstants.four,
  },
  row7: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: DimensionConstants.five,
    marginBottom: DimensionConstants.ten,
    paddingHorizontal: DimensionConstants.four,
  },
  row8: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: DimensionConstants.ten,
    paddingVertical: DimensionConstants.ten,
  },
  row9: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: DimensionConstants.ten,
    paddingVertical: DimensionConstants.ten,
  },
  column2: {
    flexDirection: 'column',
    paddingHorizontal: DimensionConstants.five,
    marginTop: DimensionConstants.eight,
  },
  column3: {
    flexDirection: 'column',
    paddingTop: 8,
  },

  text: {
    fontSize: 15,
    color: ColorConstants.black,
    fontWeight: 'regular',
    lineHeight: 20,
  },
  text2: {
    fontSize: 15,
    fontWeight: 'medium',
    color: ColorConstants.gray,
    lineHeight: 20,
  },
  text3: {
    fontSize: 14,
    color: ColorConstants.black,
    fontWeight: 'medium',
    flex: 1,
    paddingLeft: DimensionConstants.eight,
  },
  text5: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 'regular',
    width: '80%',
  },
  text6: {
    fontSize: 14,
    color: ColorConstants.orangeText,
    marginRight: DimensionConstants.five,
    paddingLeft: DimensionConstants.five,
    paddingRight: DimensionConstants.fifty,
  },
  text7: {
    fontSize: 11,
    color: ColorConstants.gray,
    marginTop: DimensionConstants.seven,
    lineHeight: 16,
  },
  text10: {
    fontSize: 15,
    fontWeight: 'medium',
    color: '#000',
    marginRight: DimensionConstants.five,
  },
  text11: {
    fontSize: 12,
    color: '#999',
  },
  salaryBlock: {
    borderRadius: 4,
    borderColor: ColorConstants.black,
  },
});

export default IncomeDetails;
