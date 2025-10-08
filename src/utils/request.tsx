import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';

const REQUEST_URLS: (string | undefined)[] = [];

const request = axios.create({
  // baseURL: 'http://192.168.154.246:8080/Dufaafinance',
  // baseURL: 'http://10.1.0.50:8082/Dufaafinance', //8080 for testing purpose
  // baseURL: 'http://uat.dufaa.saudia.host:8082/Dufaafinance', //8080
  baseURL: 'http://dev.dufaa.saudia.host:8080/Dufaafinance', // dev

  // baseURL: 'http://10.1.0.50:8082/Dufaafinance', //8080

  timeout: 120000, 
  withCredentials: true,
});

export const baseUrLForShare = request.defaults.baseURL;

request.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> => {
    try {
      const isFormData = config.data instanceof FormData;
      const authToken = await AsyncStorage.getItem('authUser');
      const sessionToken = await AsyncStorage.getItem('session-token');

      const parsedToken = JSON.parse(authToken);

      if (authToken) config.headers['Authorization'] = `Bearer ${parsedToken}`;
      if (sessionToken) config.headers['session-token'] = sessionToken;

      config.headers['sourceChannel'] = 'DigitalMobile';

      if (isFormData) {
        delete config.headers['Content-Type'];
        // config.headers['Content-Type'] = 'application/x-www-form-urlencoded'
      } else {
        config.headers['Content-Type'] = 'application/json';
      }

      REQUEST_URLS.push(config.url);
    } catch (error) {
      console.error('Error fetching or parsing token from AsyncStorage', error);
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

request.interceptors.response.use(
  (response: AxiosResponse) => {
    const index = REQUEST_URLS.indexOf(response.config.url);
    if (index > -1) {
      REQUEST_URLS.splice(index, 1);
    }
    return response;
  },
  (error: AxiosError) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.log('hello');
    }
    return Promise.reject(error);
  },
);

export default request;
