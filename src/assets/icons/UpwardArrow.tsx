import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function UpwardArrow({color = '#3F1956', ...props}: any) {
  return (
    <Svg
      width={20}
      height={11}
      viewBox="0 0 20 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M18 9l-8-7-8 7"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default UpwardArrow;
