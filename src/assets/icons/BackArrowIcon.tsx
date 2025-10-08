import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function BackArrowIcon(props: any) {
  const {height, width} = props;
  return (
    <Svg
      width={height ?? 17}
      height={width ?? 31}
      viewBox="0 0 17 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M15 2L2 15.5 15 29"
        stroke="#fff"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default BackArrowIcon;
