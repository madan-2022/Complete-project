import {useState, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useCurrentLang() {
  const [isRtl, setIsRtl] = useState(false);
  const [dir, setDir] = useState(false);

  useEffect(() => {
    const loadDirection = async () => {
      try {
        const direction = await AsyncStorage.getItem('language');
        
        if (direction == null) {
          setIsRtl('en');
          setDir(false);
        } else {
          setDir(direction === 'ar');
          setIsRtl(direction);
        }
      } catch (error) {
        console.error('Error loading direction from storage:', error);
      }
    };

    loadDirection();
  }, []);

  return {isRtl, dir};
}

export default useCurrentLang;
