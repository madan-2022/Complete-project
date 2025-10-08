import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function RightArrowIcon({
  width = 9,
  height = 13,
  color = '#30344480',
  ...props
}: any) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 9 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1 1l7 7.5L1 16"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default RightArrowIcon;
