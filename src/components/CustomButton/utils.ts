import {ViewStyle, TextStyle, ImageStyle} from 'react-native';

export interface propTypes {
  title: string; // button title
  variant?: ButtonType; // button types like primary or border or danger
  onPress: () => void; // action
  disabled?: boolean; // to disable button
  style?: ViewStyle | Array<ViewStyle>; // to give styles if any
  textStyles?: TextStyle | Array<TextStyle> | any; // to give style to the text
  activeOpacity?: number; // onPress action visability on button
  icon?: any; // if there is any left icon
  iconStyle?: ImageStyle | Array<ImageStyle>; // for icon style
  pairButton?: boolean; // to have two button in a row
  smallButton?: boolean; // to have small button is size
  fzise?: any;
}
export enum ButtonType {
  PRIMARY_THEME = 'primary',
  BORDER_BUTTON = 'bordered',
  DANGER_BUTTON = 'danger',
}
