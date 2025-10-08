import { useEffect, useState } from 'react';
import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid, Platform } from 'react-native';

type Location = {
    latitude: number;
    longitude: number;
    accuracy?: number;
};

export const useCurrentLocation = () => {
    const [location, setLocation] = useState<Location | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const requestLocationPermission = async () => {
          if (Platform.OS === 'android') {
            try {
              const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                  title: 'Location Permission',
                  message: 'App needs access to your location',
                  buttonNeutral: 'Ask Me Later',
                  buttonNegative: 'Cancel',
                  buttonPositive: 'OK',
                },
              );
              if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                getCurrentLocation();
              } else {
                console.log('Location permission denied');
              }
            } catch (err) {
              console.warn(err);
            }
          } else {
            getCurrentLocation();
          }
        };
      
        const getCurrentLocation = () => {
          Geolocation.getCurrentPosition(
            (position) => {
              setLocation(position.coords);
              console.log(position,"ppppppp")
            },
            (error) => {
              console.log(error.code, error.message);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
          );
        };
      
        requestLocationPermission();
      }, []);

    return { location, error };
};



    
