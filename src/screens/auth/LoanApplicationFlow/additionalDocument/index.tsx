import React, { useState, useCallback } from 'react';
import { Image, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';

import HeaderImage from '../../../../components/HeaderImage';
import CustomText from '../../../../components/CustomText';
import Spacing from '../../../../components/Spacing';
import UploadFileIcon from '../../../../assets/icons/UploadFileICon';
import CustomButton from '../../../../components/CustomButton';
import UnAuthHeader from '../../../unAuth/registrationFlow/unAuthHeader';
import DeleteIcon from '../../../../assets/icons/DeleteIcon';
import TickIcon from '../../../../assets/icons/TickIcon';

import { ImageConstants } from '../../../../constants/ImageConstants';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import { ColorConstants } from '../../../../constants/ColorConstants';
import { RootState } from '../../../../redux/Store';
import api from '../../LoanApplicationFlow/CreateLoanService';
import {
  convertToBase64,
  getMimeType,
  pickDocument,
  showToast,
} from '../../../../utils/utils';

const documentArray = [
  {
    sno: 4,
    documentname_en_us: 'Salary Certificate',
    documenttypeid: 'DT3',
    documentid: 'D107',
    dmsname: 'Salary_Certificate',
    isactive: true,
    documentname_ar_sa: 'شهادة الراتب',
    note: '- Should not be older than 30 days',
  },
  {
    sno: 15,
    documentname_en_us: 'Bank Statement',
    documenttypeid: 'DT3',
    documentid: 'D119',
    dmsname: 'Bank_Statement',
    isactive: true,
    documentname_ar_sa: 'كشف حساب بنكي',
    note: '',
  },
  {
    sno: 48,
    documentname_en_us: 'Ceritifcate of Employment History and Wages',
    documenttypeid: 'DT5',
    documentid: 'D152',
    dmsname: 'Ceritifcate_of_Employment_History_and_Wages',
    isactive: true,
    documentname_ar_sa: 'شهادة مدد وأجور مشترك',
    note: '',
  },
];

const AdditionalDocument = () => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const applicationNo = useSelector(
    (s: RootState) => s.createLoan.applicationNo,
  );

  const [documents, setDocuments] = useState<Record<string, string>>({});
  const [isDoc, setIsDoc] = useState(false);

  const handleUpload = useCallback(
    async (doc: (typeof documentArray)[0]) => {
      try {
        const result = await pickDocument();
        if (!result?.localUri) return;

        const fileName = result.localUri.split('/').pop() || '';
        const base64Data = await convertToBase64(result.localUri);

        const mimeType = getMimeType(result.localUri);
        const fileType = mimeType?.split('/')[1];

        const payload = {
          base64Data,
          docCode: doc?.documentid,
          docName: doc.dmsname,
          applicationNo,
          fileType: fileType,
        };

        const response = await api.uploadDocumnent(payload);

        setDocuments(prev => ({
          ...prev,
          [doc.documentid]: fileName,
        }));

        setIsDoc(true);

        showToast('Document uploaded successfully', 'success');
      } catch (error: any) {
        console.error('Upload Error:', error?.message || error);
        showToast('Error uploading document', 'error');
      }
    },
    [applicationNo],
  );

  const handleDelete = (documentid: string) => {
    setDocuments(prev => {
      const updated = { ...prev };
      delete updated[documentid];
      return updated;
    });

    setIsDoc(prev => Object.keys(documents).length > 1);
  };

  return (
    <View style={styles.container}>
      <HeaderImage />
      <UnAuthHeader
        title="Additional Documents"
        langnot={false}
        showLanguageIcon={false}
      />

      <View style={styles.contentContainer}>
        <View style={[styles.box, { backgroundColor: theme?.whiteColor }]}>
          <Image source={ImageConstants?.uploadDoc} style={styles.image} />
          <Spacing height={10} />
          <CustomText
            h24
            color={theme?.primaryTextColor}
            h24Style={styles.title}
          >
            Upload Additional Documents
          </CustomText>
          <Spacing height={10} />
          <CustomText style={styles.subtitle}>
            To proceed with your application, we need you to upload the
            following documents.
          </CustomText>
          <Spacing height={10} />

          <View
            style={[styles.divider, { backgroundColor: theme?.borderColor }]}
          />

          {documentArray.map(doc => {
            const uploadedFileName = documents[doc.documentid];

            return (
              <View key={doc.documentid}>
                {uploadedFileName ? (
                  <View style={styles.uploadedBox}>
                    <View style={styles.uploadedRow}>
                      <TickIcon color={ColorConstants.midGreen} />
                      <Spacing width={DimensionConstants.five} />
                      <CustomText
                        numberOfLines={1}
                        ellipsizeMode="middle"
                        style={styles.uploadedFileName}
                      >
                        {uploadedFileName}
                      </CustomText>
                    </View>
                    <TouchableOpacity
                      onPress={() => handleDelete(doc.documentid)}
                    >
                      <DeleteIcon
                        width={DimensionConstants.eighteen}
                        height={DimensionConstants.eighteen}
                        color={ColorConstants.gray}
                      />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View>
                    <TouchableOpacity onPress={() => handleUpload(doc)}>
                      <View style={styles.docRow}>
                        <UploadFileIcon
                          color="#BD5200"
                          height={20}
                          width={20}
                        />
                        <Spacing width={5} />
                        <CustomText style={styles.docTitle}>
                          Upload {doc.documentname_en_us} (Required)
                        </CustomText>
                      </View>
                      <Spacing height={5} />
                      {!uploadedFileName && doc.note && (
                        <CustomText style={styles.noteText}>
                          {doc.note}
                        </CustomText>
                      )}
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.submitButtonContainer}>
        <CustomButton
          title="Submit Documents"
          disabled={Object.keys(documents).length === 0}
        />
      </View>
    </View>
  );
};

export default AdditionalDocument;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 16,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  box: {
    padding: DimensionConstants.ten,
    marginHorizontal: DimensionConstants.fifteen,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  image: {
    height: 100,
    width: 100,
    objectFit: 'contain',
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#4D4D4D',
    textAlign: 'center',
    lineHeight: 20,
  },
  divider: {
    height: 0.5,
    width: 280,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    width: '100%',
    marginLeft: 20,
  },

  docTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#BD5200',
    textAlign: 'left',
    width: '90%',
  },

  uploadedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: DimensionConstants.one,
    borderColor: ColorConstants.lightGray,
    borderRadius: DimensionConstants.ten,
    paddingHorizontal: DimensionConstants.five,
    paddingVertical: DimensionConstants.four,
    backgroundColor: ColorConstants.dividerGray,
    marginTop: 8,
    marginHorizontal: 20,
    justifyContent: 'space-between',
    width: '85%',
  },

  uploadedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    // flex: 1,
  },

  uploadedFileName: {
    fontSize: 14,
    lineHeight: 20,
    color: ColorConstants.black,
    flexShrink: 1,
  },

  noteText: {
    fontSize: 11,
    fontWeight: '400',
    color: '#808080',
    textAlign: 'center',
  },
  submitButtonContainer: {
    marginHorizontal: 20,
    bottom: 20,
  },
});
