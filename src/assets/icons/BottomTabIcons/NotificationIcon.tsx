import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface NotificationIconProps {
  color?: string; // Add color prop
}

function NotificationIcon({ color = "#9498A9" }: NotificationIconProps) {
  return (
    <Svg
      width={25}
      height={23}
      viewBox="0 0 22 25"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M14.692 22.228c0 .637-.234 1.25-.656 1.718-.423.467-1.001.754-1.62.802l-.185.006H9.769c-.62 0-1.219-.24-1.674-.674a2.553 2.553 0 01-.78-1.663l-.007-.19h7.384zM11 .754a8.5 8.5 0 015.986 2.483 8.95 8.95 0 012.624 6.056l.005.303v4.755l2.242 4.602a1.42 1.42 0 01-.023 1.29 1.377 1.377 0 01-.438.489c-.182.124-.39.201-.608.225l-.142.007H1.354c-.219 0-.434-.054-.628-.158a1.365 1.365 0 01-.485-.44 1.41 1.41 0 01-.154-1.28l.056-.133 2.242-4.602V9.596c0-2.345.908-4.594 2.524-6.252A8.504 8.504 0 0111 .754z"
        fill={color} // Use color prop
      />
    </Svg>
  );
}

export default NotificationIcon;
