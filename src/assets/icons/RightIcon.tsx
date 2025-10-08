import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';

interface RightIconProps {
  color?: string;
  width?: string;
  height?: string;
}

function RightIcon({color = '', width= '15', height='15'}: RightIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <G clipPath="url(#clip0_5096_7644)">
        <Path
          d="M3.75 13.5L9 18.75l12-12"
          stroke={color} // Use the color prop for stroke
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_5096_7644">
          <Path fill="#fff" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default RightIcon;
