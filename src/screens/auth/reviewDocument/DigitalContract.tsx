import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View, SafeAreaView } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import CustomPdfViewer from '../../../components/CustomPdfViewer/CustomPdfViewer';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import PdfViewerHeader from '../../unAuth/pdfViewerHeader';
import CustomText from '../../../components/CustomText';
import UploadFileIcon from '../../../assets/icons/UploadFileICon';
import CustomButton from '../../../components/CustomButton';
import { RouteProp, useRoute } from '@react-navigation/native';
import DownloadSvg from '../../../assets/icons/downloadSvg';

type DigitalContractRouteParams = {
  documentTitle: string;
  onViewed: () => void;
};
const DigitalContract = () => {
  const theme = useSelector((state: RootState) => state.theme);
  const route =
    useRoute<RouteProp<{ params: DigitalContractRouteParams }, 'params'>>();
  const { documentTitle, onViewed } = route.params || {};

  useEffect(() => {
    if (onViewed) {
      setTimeout(() => {
        onViewed();
      }, 1000);
    }
  }, []);
  const handleError = (error: any) => {
    console.log('Failed to load PDF:', error);
  };

  const handleLoadComplete = (numberOfPages: number, filePath: string) => {
    console.log(
      `PDF loaded with ${numberOfPages} pages. File path: ${filePath}`,
    );
    () => onViewed?.();
  };

  const handlePageChanged = () => {
    console.log('Hello');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#6C6C6C' }]}>
      <View style={{ backgroundColor: theme?.theme?.backgroundColor }}>
        <PdfViewerHeader
          title={documentTitle ? documentTitle : 'Digital Contract'}
        />
        <View style={styles.infoRow}>
          <CustomText h15 color={theme?.theme?.primaryTextColor}>
            {'Please read the Digital Contract'}
          </CustomText>
          <DownloadSvg size={30} />
        </View>
      </View>

      <View style={styles.contentWrapper}>
        <ScrollView contentContainerStyle={styles?.scrollContent}>
          <CustomPdfViewer
            source={{ uri: 'bundle-assets://termsCondition.pdf' }}
            initialPage={1}
            onPageChanged={handlePageChanged}
            onError={handleError}
            onLoadComplete={handleLoadComplete}
          />
        </ScrollView>
      </View>

      <View
        style={[
          styles.buttonContainer,
          { backgroundColor: theme?.theme?.whiteColor },
        ]}
      >
        <CustomButton style={{ width: '100%' }} title={'I read the document'} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    padding: DimensionConstants.ten,
    marginLeft: DimensionConstants?.ten,
    marginVertical: DimensionConstants.fifteen,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contentWrapper: {
    flex: 1,
    paddingHorizontal: DimensionConstants.ten,
  },
  scrollContent: {
    paddingBottom: DimensionConstants.twenty, // to avoid being covered by button
  },
  buttonContainer: {
    padding: DimensionConstants.ten,
    borderTopLeftRadius: DimensionConstants.fifteen,
    borderTopRightRadius: DimensionConstants.fifteen,
    paddingVertical: DimensionConstants?.twenty,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 8,
  },
});

export default DigitalContract;
