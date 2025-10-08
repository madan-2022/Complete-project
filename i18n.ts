import en from './src/lang/en/en.json';
import ar from './src/lang/ar/ar.json';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as RNLocalize from 'react-native-localize';
import React from 'react';

// Local fallback translations
const localTranslations = {
  en: en,
  ar: ar,
};

const SUPPORTED_LANGUAGES = ['en', 'ar'];
const API_BASE_URL = 'http://dev.dufaa.saudia.host:8080/Dufaafinance/api/messages';
// const API_BASE_URL = 'http://uat.dufaa.saudia.host:8082/Dufaafinance/api/messages';
const API_TIMEOUT = 6000; // 10 seconds
const LOADER_MINIMUM_TIME = 6000; // 10 seconds

// App state management
let appInitializationState = {
  isLoading: true,
  isReady: false,
  hasApiData: false,
  error: null,
  startTime: null,
};

// Language detector
const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: async (callback) => {
    try {
      const savedLanguage = await AsyncStorage.getItem('language');
      if (savedLanguage) {
        callback(savedLanguage);
        return;
      }

      const locales = RNLocalize.getLocales();
      const deviceLanguage = locales?.[0]?.languageCode;
      const selectedLanguage = SUPPORTED_LANGUAGES.includes(deviceLanguage)
        ? deviceLanguage
        : 'en';

      callback(selectedLanguage);
    } catch (e) {
      console.log('Language detection error:', e);
      callback('en');
    }
  },
  init: () => {},
  cacheUserLanguage: async (lng) => {
    try {
      await AsyncStorage.setItem('language', lng);
    } catch (e) {
      console.log('Caching language error:', e);
    }
  },
};

// Fetch translations from API
const fetchApiTranslations = async (lng) => {
  try {
    console.log(`Fetching API translations for ${lng}...`);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const apiUrl = `${API_BASE_URL}/config?locale=${lng}&version=1`;
    const response = await fetch(apiUrl, {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    clearTimeout(timeoutId);
console.log(response,"respospopsopsop")
    if (response.ok) {
      const json = await response.json();

      await AsyncStorage.setItem(`api_translation_${lng}`, JSON.stringify(json));
      return { success: true, data: json };
    } else {
      console.warn(`API error for language ${lng}:`, response.status);
      return { success: false, error: `HTTP ${response.status}` };
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      console.warn(`API timeout for language ${lng}`);
      return { success: false, error: 'API Timeout' };
    }
    console.warn(`API fetch failed for ${lng}:`, error);
    return { success: false, error: error.message };
  }
};

// Get cached API translations
const getCachedApiTranslations = async (lng) => {
  try {
    const cached = await AsyncStorage.getItem(`api_translation_${lng}`);
    if (cached) {
      console.log(`Using cached API data for ${lng}`);
      return JSON.parse(cached);
    }
    return null;
  } catch (error) {
    console.log('Cache read error:', error);
    return null;
  }
};

// State change listeners
const stateChangeListeners = [];

const notifyStateChange = () => {
  stateChangeListeners.forEach((listener) => {
    try {
      listener(appInitializationState);
    } catch (error) {
      console.error('State change listener error:', error);
    }
  });
};

// Initialize i18n core
i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    fallbackLng: 'en',
    react: { useSuspense: false },
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: { translation: localTranslations.en },
      ar: { translation: localTranslations.ar },
    },
    initImmediate: false,
  });

// Main app initialization
const initializeI18nWithLoader = async () => {
  try {
    appInitializationState.startTime = Date.now();
    appInitializationState.isLoading = true;
    appInitializationState.isReady = false;
    appInitializationState.hasApiData = false;
    appInitializationState.error = null;
    notifyStateChange();

    const currentLanguage = await new Promise((resolve) => {
      languageDetector.detect(resolve);
    });

    console.log(`Detected language: ${currentLanguage}`);

    let translations = null;
    let hasApiData = false;

    const apiPromise = fetchApiTranslations(currentLanguage);
    const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve(null), API_TIMEOUT));

    const result = await Promise.race([apiPromise, timeoutPromise]);

    if (result && result.success) {
      translations = result.data;
      hasApiData = true;
      appInitializationState.hasApiData = true;
    } else {
      const cached = await getCachedApiTranslations(currentLanguage);
      translations = cached || localTranslations[currentLanguage] || localTranslations.en;

      if (cached) {
        console.log('Using cached API data');
      } else {
        console.log('Using local fallback data');
      }
    }

    // Ensure loader is shown for full 10 seconds
    const elapsedTime = Date.now() - appInitializationState.startTime;
    const remainingTime = Math.max(0, LOADER_MINIMUM_TIME - elapsedTime);
    if (remainingTime > 0) {
      console.log(`Waiting ${remainingTime}ms more for minimum loader time...`);
      await new Promise((resolve) => setTimeout(resolve, remainingTime));
    }

    i18n.addResourceBundle(currentLanguage, 'translation', translations, true, true);
    await i18n.changeLanguage(currentLanguage);

    appInitializationState.isLoading = false;
    appInitializationState.isReady = true;
    notifyStateChange();

    console.log('i18n initialized and app is ready');
    return true;
  } catch (error) {
    console.error('i18n initialization error:', error);
    appInitializationState.isLoading = false;
    appInitializationState.error = error.message;
    notifyStateChange();
    return false;
  }
};

// Hook for React components
export const useAppInitialization = () => {
  const [appState, setAppState] = React.useState(() => ({
    ...appInitializationState,
  }));

  React.useEffect(() => {
    const unsubscribe = addStateChangeListener((newState) => {
      setAppState({ ...newState });
    });

    return unsubscribe;
  }, []);

  return appState;
};

// Public API
export const initializeApp = initializeI18nWithLoader;
export const getAppState = () => ({ ...appInitializationState });
export const isAppReady = () => appInitializationState.isReady && !appInitializationState.isLoading;
export const isAppLoading = () => appInitializationState.isLoading;
export const getAppError = () => appInitializationState.error;

export const loadTranslationAsync = async (lng, onLoadedCallback) => {
  try {
    const timeoutPromise = new Promise((resolve) =>
      setTimeout(() => {
        console.warn('API response took too long. Using local translation.');
        resolve(localTranslations[lng] || localTranslations.en);
      }, API_TIMEOUT)
    );

    const translations = await Promise.race([
      fetchTranslation(lng),
      timeoutPromise,
    ]);

    i18n.addResourceBundle(lng, 'translation', translations, true, true);
    await i18n.changeLanguage(lng);
  } catch (e) {
    console.error('loadTranslationAsync failed:', e);
  } finally {
    // 👇 Ensure loader hides no matter what
    if (onLoadedCallback) onLoadedCallback();
  }
};

export const refreshFromAPI = async () => {
  try {
    const currentLanguage = i18n.language || 'en';
    const apiResult = await fetchApiTranslations(currentLanguage);

    if (apiResult.success) {
      i18n.addResourceBundle(currentLanguage, 'translation', apiResult.data, true, true);
      console.log('Translations refreshed from API');
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error refreshing from API:', error);
    return false;
  }
};

export const addStateChangeListener = (listener) => {
  stateChangeListeners.push(listener);
  return () => {
    const index = stateChangeListeners.indexOf(listener);
    if (index > -1) {
      stateChangeListeners.splice(index, 1);
    }
  };
};

export { i18n as default };