import { NativeModules, Platform } from "react-native";
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from "@react-native-async-storage/async-storage";



const { VPNDetector,RootCheck ,DevOptions  } = NativeModules;

export const checkVPNConnection = async (): Promise<boolean> => {
  try {
    // First try using our native module if available
    if (VPNDetector && typeof VPNDetector.isVpnActive === 'function') {
      try {
        const isVpnActive = await VPNDetector.isVpnActive();
        console.log(`VPN detection from native module: ${isVpnActive}`);
        return isVpnActive;
      } catch (nativeError) {
        console.log(`Error using native VPN detection: ${nativeError}`);
        // Continue with fallback methods
      }
    }
    
    // Fallback to NetInfo
    const state = await NetInfo.fetch();
    console.log(`NetInfo connection type: ${state.type}`);
    
    // Primary check if NetInfo directly reports VPN
    if (state.type === 'vpn') {
      console.log('VPN detected via NetInfo type');
      return true;
    }
    
    // For Android: Check details from NetInfo
    if (Platform.OS === 'android' && state.details) {
      console.log(`NetInfo details: ${JSON.stringify(state.details)}`);
      
      // Some Android VPNs show up in the interface name
      if (state.details.interface && 
          (state.details.interface.includes('tun') || 
           state.details.interface.includes('ppp') ||
           state.details.interface.includes('tap'))) {
        console.log(`VPN detected via interface name: ${state.details.interface}`);
        return true;
      }
    }
    
    // For iOS: Additional checks with NetInfo details
    if (Platform.OS === 'ios' && state.details) {
      console.log(`NetInfo iOS details: ${JSON.stringify(state.details)}`);
      
      // Some iOS VPNs have specific indicators
      if (state.details.isVPN === true) {
        console.log('VPN detected via iOS isVPN flag');
        return true;
      }
    }
    
    console.log('No VPN detected');
    return false;
  } catch (error) {
    console.log(`Failed to check VPN connection: ${error}`);
    return false;
  }
};



export const checkIfRooted = async () => {
  try {
    const isRooted = await RootCheck.isDeviceRooted();
    console.log('Rooted:', isRooted);
    return isRooted;  // Return the boolean result here
  } catch (e) {
    console.error('Root check failed:', e);
    return false; // Return false or null if error occurs
  }
};



export const checkDevOptions = async () => {
  try {
    const enabled = await DevOptions.isDeveloperOptionsEnabled();
    console.log('Developer Options enabled:', enabled);
    return enabled;
  } catch (e) {
    console.error('Error checking Developer Options:', e);
    return false;
  }
};


export const saveToAsyncStorage = async (
  key: string,
  value: string,
): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.error('Error saving to AsyncStorage:', error);
  }
};