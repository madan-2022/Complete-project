import {Keyboard} from 'react-native';
import Snackbar, {SnackBarOptions} from 'react-native-snackbar';
// import {RootState} from '../../redux/Store';
class SnackbarHandler {
  private closeKeyboard = () => {
    Keyboard.dismiss();
  };

  errorToast = (text: string, options?: SnackBarOptions) => {
    if (!text) {
      return;
    }
    this.closeKeyboard();
    Snackbar.show({
      backgroundColor: 'red',
      duration: 1200,
      ...options,
      text,
    });
  };

  successToast = (text: string, options?: SnackBarOptions) => {
    if (!text) {
      return;
    }
    this.closeKeyboard();
    Snackbar.show({
      backgroundColor: 'green',
      duration: 1200,
      ...options,
      text,
    });
  };

  infoToast = (text: string, options?: SnackBarOptions) => {
    if (!text) {
      return;
    }
    this.closeKeyboard();
    Snackbar.show({
      backgroundColor: '#17a2b8',
      duration: 1200,
      ...options,
      text,
    });
  };
}

export default new SnackbarHandler();
