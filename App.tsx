import './i18n';
import React from 'react';
import { Platform, SafeAreaView, StatusBar } from 'react-native';
import MainNavigation from './src/navigation/MainNavigation';
import { Provider } from 'react-redux';
import { store } from './src/redux/Store';
import { LanguageProvider } from './src/utils/languageContext';
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';

function App(): React.JSX.Element {
  const toastConfig = {
    success: props => (
      <BaseToast
        {...props}
        style={{
          borderLeftColor: 'green',
          zIndex: 99999,
          elevation: 99999,
        }}
        contentContainerStyle={{
          paddingHorizontal: 15,
        }}
        text1Style={{
          fontSize: 15,
          fontWeight: '400',
        }}
      />
    ),
    error: props => (
      <ErrorToast
        {...props}
        style={{
          borderLeftColor: 'red',
          zIndex: 99999,
          elevation: 99999,
        }}
        contentContainerStyle={{
          paddingHorizontal: 15,
        }}
        text1Style={{
          fontSize: 15,
          fontWeight: '400',
        }}
      />
    ),
  };
  return (
    <SafeAreaView
      style={{ flex: 1, marginTop: Platform.OS === 'ios' ? 20 : 0 }}
    >
      <Provider store={store}>
        <LanguageProvider>
          <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
            <MainNavigation />
          </SafeAreaView>
          <Toast
            config={toastConfig}
            style={{ zIndex: 99999, elevation: 99999 }}
          />
        </LanguageProvider>
      </Provider>
    </SafeAreaView>
  );
}

export default App;
                   