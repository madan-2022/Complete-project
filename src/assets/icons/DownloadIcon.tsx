import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';
interface DownloadIconProps {
  color?: string;
  width?:number;
  height?:number;
}
function DownloadIcon({
  color = '#3F1956',
  width = 33,
  height = 32,
  ...props
}: DownloadIconProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 33 32"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G
        clipPath="url(#clip0_4491_25064)"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M16.5 19V5M27.5 19v7a1 1 0 01-1 1h-20a1 1 0 01-1-1v-7" />
        <Path d="M21.5 14l-5 5-5-5" />
      </G>
      <Defs>
        <ClipPath id="clip0_4491_25064">
          <Path fill="#fff" transform="translate(.5)" d="M0 0H32V32H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default DownloadIcon;
