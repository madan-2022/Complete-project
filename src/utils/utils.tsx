import Toast from 'react-native-toast-message';
import { pick, keepLocalCopy } from '@react-native-documents/picker';
import RNFS from 'react-native-fs';
import React, { JSX } from 'react';
import { Alert, Image, ImageStyle, StyleProp } from 'react-native';
import { ImageConstants } from '../constants/ImageConstants';
import moment from 'moment';


export enum INPUT_BORDER {
  EMPTY = -1,
  SUCCESS = 0,
  ERROR = 1,
  LOADING = 2,
}

export const calculateAge = (dateOfBirth: string | Date): number => {
  return moment().diff(moment(dateOfBirth), 'years');
};

export const generateTransactionId = (length = 10) => {
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const maskNumber = (number: string | number): string => {
  const numStr = number.toString();
  const visibleDigits = 3;

  if (numStr.length <= visibleDigits) return numStr; // no need to mask

  const masked = '*'.repeat(numStr.length - visibleDigits) + numStr.slice(-visibleDigits);
  return masked;
};

type ToastType = 'success' | 'error';

export const showToast = (message: string, type: ToastType = 'success') => {
  Toast.show({
    type,
    text1: message,
    position: 'bottom',
    visibilityTime: 3000,
    autoHide: true,
    topOffset: 50,
  });
};

export const getMimeType = (uri: string): string => {
  const extension = uri.split('.').pop()?.toLowerCase();

  const mimeTypes: { [key: string]: string } = {
    pdf: 'application/pdf',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    txt: 'text/plain',
    csv: 'text/csv',
    json: 'application/json',
  };

  return mimeTypes[extension || ''] || 'application/octet-stream';
};

export const pickDocument = async () => {
  try {
    const [{ name, uri, size }] = await pick();

    // Allowed file types
    const allowedExtensions = ['pdf', 'png', 'jpg', 'jpeg'];
    const fileExtension = name?.split('.').pop()?.toLowerCase();

    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      Alert.alert('Only PDF, PNG, JPG, and JPEG files are allowed');
      return null;
    }

    // Check file size (5MB = 5 * 1024 * 1024 bytes)
    const MAX_FILE_SIZE = 5 * 1024 * 1024;
    if (size && size > MAX_FILE_SIZE) {
      Alert.alert('File size is greater than maximum allowed size of 5MB');
      return null;
    }

    const [copyResult] = await keepLocalCopy({
      files: [
        {
          uri,
          fileName: name ?? 'fallback-name',
        },
      ],
      destination: 'documentDirectory',
    });

    if (copyResult.status === 'success') {
      console.log(copyResult.localUri);
      return copyResult;
    }
  } catch (err) {
    console.error('Error picking document:', err);
    throw err;
  }
};



// export const pickImage = async () => {
//   const result = await launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 });
//   if (result.didCancel) return null;

//   const asset = result.assets?.[0];
//   if (!asset?.uri) return null;
  
//   // Optional: check size
//   if (asset.fileSize && asset.fileSize > 5 * 1024 * 1024) {
//     Alert.alert('File size exceeds 5MB');
//     return null;
//   }
//   return asset;
// };


export const convertToBase64 = async (fileUri: string) => {
  try {
    const base64 = await RNFS.readFile(fileUri, 'base64');
    return base64;
  } catch (error) {
    console.error('Error converting to base64:', error);
    throw error;
  }
};

interface CurrencyIconProps {
  size?: number;
  style?: StyleProp<ImageStyle>;
}
export function getCurrencyIcon(
  size: number = 16,
  style?: StyleProp<ImageStyle>,
): JSX.Element {
  return (
    <Image
      source={ImageConstants.CurrencyLogo}
      resizeMode="contain"
      style={[{ width: size, height: size }, style]}
    />
  );
}


interface DataItem {
  value: string;
  label: string;
}

export const extractKeyVal = (optionSet: DataItem[], keyName: string | number | null | undefined) => {
  // Handle null, undefined, empty array, or invalid keyName
  if (!optionSet || optionSet.length === 0 || keyName == null || keyName === '') {
    return '';
  }
  
  // Convert keyName to string for comparison (handles numbers like 0, 1, etc.)
  const keyStr = String(keyName);
  
  // Find the matching option
  return optionSet.find(obj => obj.value === keyStr)?.label || '';
};
