import React, { useRef } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import WebView from 'react-native-webview';

interface Props {
  siteKey?: string;
  onVerify?: (token: string) => void;
}

const ReCaptcha: React.FC<Props> = ({ siteKey, onVerify }) => {
  const webviewRef = useRef<WebView>(null);

  // Use Google’s TEST key if none provided
  const finalSiteKey = siteKey || '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://www.google.com/recaptcha/api.js" async defer></script>
        <script type="text/javascript">
          function onDataCallback(response) {
            window.ReactNativeWebView.postMessage(response);
          }
          function onDataExpired() {
            window.ReactNativeWebView.postMessage("expired");
          }
          function onDataError() {
            window.ReactNativeWebView.postMessage("error");
          }
        </script>
      </head>
      <body>
        <div style="margin-top:50px; text-align:center;">
          <div class="g-recaptcha"
              data-sitekey="${finalSiteKey}"
              data-callback="onDataCallback"
              data-expired-callback="onDataExpired"
              data-error-callback="onDataError">
          </div>
        </div>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        originWhitelist={['*']}
        source={{ html }}
        javaScriptEnabled
        onMessage={(event) => {
          const token = event.nativeEvent.data;
          if (onVerify) {
            onVerify(token);
          }
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 300,
    width: '100%',
  },
});

export default ReCaptcha;
