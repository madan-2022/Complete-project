import React from 'react';
import CustomPdfViewer from '../../components/CustomPdfViewer/CustomPdfViewer';
import { RootState } from '../../redux/Store';

import { DimensionConstants } from '../../constants/DimensionConstants';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import PdfViewerHeader from './pdfViewerHeader';

const termsAndConditions = ({ route }) => {
  const { title,key } = route.params;
  // const { t } = useTranslation();

  const theme = useSelector((state: RootState) => state.theme);

const pdfSource =
  Platform.OS === 'ios'
    ? key === 'termsTitle'
      ? require('../../assets/termsCondition.pdf')
      : require('../../assets/privacyPolicy.pdf')
    : key === 'termsTitle'
      ? { uri: 'bundle-assets://termsCondition.pdf' }
      : { uri: 'bundle-assets://privacyPolicy.pdf' };

  const handleError = (error: any) => {
    console.log('Failed to load PDF:', error);
  };

  const handleLoadComplete = (numberOfPages: number, filePath: string) => {
    console.log(
      `PDF loaded with ${numberOfPages} pages. File path: ${filePath}`,
    );
  };

  const handlePageChanged = () => {
    console.log('Hello');
  };

  return (
    <View style={{ backgroundColor: '#6C6C6C' }}>
      <PdfViewerHeader title={title} />
      <View style={styles.pdfContainer}>
        <ScrollView>
          <CustomPdfViewer
            source={pdfSource}
            initialPage={1}
            onPageChanged={handlePageChanged}
            onError={handleError}
            onLoadComplete={handleLoadComplete}
          />
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  pdfContainer: {
    height: '100%',
    paddingHorizontal: DimensionConstants.ten,
    paddingVertical: DimensionConstants.sixteen,
  },
});

export default termsAndConditions;
