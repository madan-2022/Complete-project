import React from 'react';
import { TouchableOpacity, View, StyleSheet, Image } from 'react-native';
import DownloadSvg from '../../assets/icons/downloadSvg';
import BackArrow from '../../assets/icons/backArrow';
import CustomText from '../../components/CustomText';
import { useNavigation } from '@react-navigation/native';
import { DimensionConstants } from '../../constants/DimensionConstants';

const PdfViewerHeader = ({ title }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        onPress={() => navigation.goBack()}
        accessibilityLabel="Go back"
      >
        <BackArrow />
      </TouchableOpacity>
      <View style={styles.titleContainer}>
        <CustomText
          color="black"
          h18
          h18Style={styles.titleText}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {title}
        </CustomText>
      </View>
      <Image
        source={{
          uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IFx9LFK9HC/nhi99h3u_expires_30_days.png',
        }}
        resizeMode="stretch"
        style={{
          width: DimensionConstants.thirty,
          height: DimensionConstants.thirty,
        }}
      />
      {/* <TouchableOpacity accessibilityLabel="Download PDF">
        <DownloadSvg />
      </TouchableOpacity> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: 16,
    paddingVertical: 18,
    elevation: 4,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 10,
  },

  titleText: {
    fontWeight: '600',
    textAlign: 'center',
    color: '#000',
  },
});

export default PdfViewerHeader;
