import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function LeftArrowIcon({color = '#D9D9D9', ...props}: any) {
  return (
    <Svg
      width={9}
      height={17}
      viewBox="0 0 9 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M8 1L1 8.5 8 16"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default LeftArrowIcon;
