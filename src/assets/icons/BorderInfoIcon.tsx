import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';

function BorderInfoIcon({color = '#fff', ...props}) {
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_3768_116889)">
        <Path
          d="M8 14A6 6 0 108 2a6 6 0 000 12z"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          d="M7.5 7.5A.5.5 0 018 8v2.5a.5.5 0 00.5.5"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path d="M7.75 6a.75.75 0 100-1.5.75.75 0 000 1.5z" fill={color} />
      </G>
      <Defs>
        <ClipPath id="clip0_3768_116889">
          <Path fill={color} d="M0 0H16V16H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default BorderInfoIcon;
