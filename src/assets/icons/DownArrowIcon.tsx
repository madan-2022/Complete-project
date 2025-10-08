import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
interface DownArrowIconProps {
  color?: string;
}
function DownArrowIcon({color = '#51266C', ...props}: DownArrowIconProps) {
  return (
    <Svg
      width={17}
      height={10}
      viewBox="0 0 17 10"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1 1.246l7.5 7 7.5-7"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default DownArrowIcon;
