import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';

function FilePdf({color = '#E38181', ...props}: any) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G
        clipPath="url(#clip0_3768_119849)"
        stroke="#E38181"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M20.25 14.25h-3v5.25M19.5 17.25h-2.25M4.5 18H6a1.875 1.875 0 100-3.75H4.5v5.25M10.5 14.25v5.25H12a2.625 2.625 0 000-5.25h-1.5zM4.5 10.5V3.75A.75.75 0 015.25 3h9l5.25 5.25v2.25" />
        <Path d="M14.25 3v5.25h5.25" />
      </G>
      <Defs>
        <ClipPath id="clip0_3768_119849">
          <Path fill="#fff" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default FilePdf;
