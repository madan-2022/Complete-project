import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
interface BackArrowProps{
  color?: string
}
function BackArrow({color= "black", ...props}: BackArrowProps) {
  return (
    <Svg
      width={13}
      height={20}
      viewBox="0 0 15 27"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M13 1.754l-11 11.5 11 11.5"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default BackArrow;
