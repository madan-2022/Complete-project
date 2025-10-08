import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';

function BookMarkIcon({color = '#3F1956', ...props}: any) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G
        clipPath="url(#clip0_3832_26776)"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M21 28l-7-5-7 5V9a1 1 0 011-1h12a1 1 0 011 1v19z" />
        <Path d="M11 4h13a1 1 0 011 1v19" />
      </G>
      <Defs>
        <ClipPath id="clip0_3832_26776">
          <Path fill="#fff" d="M0 0H32V32H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default BookMarkIcon;
