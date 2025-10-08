import React from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import Pdf from 'react-native-pdf';
interface CustomPdfViewerProps {
  source: { uri: string; cache?: boolean };
  initialPage?: number;
  onPageChanged?: (page: number, numberOfPages: number) => void;
  onError?: (error: any) => void;
  onLoadComplete?: (numberOfPages: number, filePath: string) => void;
  style?: any;
}

const CustomPdfViewer: React.FC<CustomPdfViewerProps> = ({
  source,
  initialPage = 1,
  onPageChanged,
  onError,
  onLoadComplete,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Pdf
        trustAllCerts={false}
        source={source}
        page={initialPage}
        onPageChanged={onPageChanged}
        onError={onError}
        onLoadComplete={onLoadComplete}
        style={styles.pdf}
        showsVerticalScrollIndicator={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  pdf: {
    flex: 1,
    backgroundColor: '#6C6C6C',
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
});

export default CustomPdfViewer;
