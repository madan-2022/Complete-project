// import axios from 'axios';
// // @ts-ignore
// import { API_URL } from '@env';
// import { Log } from './Log';
// // import { removeFromAsyncStorage, retrieveFromAsyncStorage } from '../utils/CustomFunctions';

// // Create the axios instance
// export const axiosInstance = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Function to set or remove the token in the headers
// export const setAuthToken = (token: string | null) => {
//   if (token) {
//     axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//   } else {
//     delete axiosInstance.defaults.headers.common['Authorization'];
//   }
// };

// // Axios request interceptor to log the baseURL
// axiosInstance.interceptors.request.use(
//   (config) => {
//     Log(`API Base URL: ${axiosInstance.defaults.baseURL}`);
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Axios response interceptor to handle unauthorized access
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     if (error?.response?.status === 401) {
//       await handleUnauthorizedAccess();
//     }
//     return Promise.reject(error?.response?.data);
//   }
// );

// // Handles unauthorized access by clearing the token and navigating to login
// const handleUnauthorizedAccess = async () => {
//   try {
//     await removeFromAsyncStorage('token');
//     setAuthToken(null);
//     // Implement navigation to login screen or other actions if needed
//   } catch (error: any) {
//     Log(`Error handling unauthorized access: ${error.message}`);
//   }
// };

// // Initializes the token on application start
// export const initializeToken = async () => {
//   try {
//     const token = await retrieveFromAsyncStorage('token');
//     setAuthToken(token);
//   } catch (error: any) {
//     Log(`Error initializing token from AsyncStorage: ${error.message}`);
//   }
// };

// // Initialize the token when the application starts
// initializeToken();
