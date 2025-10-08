import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';
interface NotePencilProps {
  color?: string;
}
function NotePencil({color = '#3F1956', ...props}: NotePencilProps) {
  return (
    <Svg
      width={20}
      height={21}
      viewBox="0 0 24 25"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G
        clipPath="url(#clip0_3768_116817)"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M12 14.5H9v-3l9-9 3 3-9 9zM15.75 4.75l3 3" />
        <Path d="M20.25 10.75V19a.75.75 0 01-.75.75h-15a.75.75 0 01-.75-.75V4a.75.75 0 01.75-.75h8.25" />
      </G>
      <Defs>
        <ClipPath id="clip0_3768_116817">
          <Path fill="#fff" transform="translate(0 .422)" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default NotePencil;
