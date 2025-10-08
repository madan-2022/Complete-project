import { StyleSheet, Text, View, TouchableOpacity, BackHandler } from 'react-native'
import React from 'react' 
import VPNErrorLogo from './VPNErrorLogo' 
import { DimensionConstants } from '../../../constants/DimensionConstants';
import CustomText from '../../../components/CustomText';
import { ColorConstants } from '../../../constants/ColorConstants';
import { t } from 'i18next';

const VpnConnectionScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconContainer}>
            {}
            <VPNErrorLogo height={DimensionConstants.twoHundred} width={DimensionConstants.twoHundred}/>
        </View>

        <CustomText style={styles.title}>
          {t('VPN-connection.VPNConnectionDetected')}
        </CustomText>

        <CustomText style={styles.subtitle}>
          {t('VPN-connection.VPNSubText')}
        </CustomText>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity  style={styles.tryAgainButton} onPress={() => {
          BackHandler.exitApp();
        }}>
            <CustomText style={styles.buttonText}>{t('VPN-connection.TryAgain')}</CustomText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Changed background color to match the design
    backgroundColor: '#3A3A3A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: DimensionConstants.ten,
  },
  card: {
    // This view wraps the icon and text content
    borderRadius: 16,
    paddingVertical: DimensionConstants.twentyFive,
    paddingHorizontal: DimensionConstants.thirty,
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    marginBottom: DimensionConstants.twenty,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: ColorConstants.white,
    textAlign: 'center',
    margin: DimensionConstants.twelve,
  },
  subtitle: {
    fontSize: 14,
    // A lighter gray for better readability
    color: '#D3D3D3',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: DimensionConstants.ten, // Added some horizontal padding
  },
  buttonContainer: {
    // Positioned the button at the bottom of the screen
    position: 'absolute',
    bottom: 40,
    width: '90%',
    alignItems: 'center',
  },
  tryAgainButton: {
    backgroundColor: '#1E1E1E',
    borderRadius: 30, // Made it more rounded to match the design
    paddingVertical: DimensionConstants.fifteen,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: ColorConstants.white,
    fontSize: 16,
    fontWeight: '500',
  },
});

export default VpnConnectionScreen;
