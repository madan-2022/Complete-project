import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';

function CloseIcon(props: {color?: string}) {
  const {color} = props;
  return (
    <Svg
      width={24}
      height={25}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G
        clipPath="url(#clip0_4491_24261)"
        stroke={color ?? '#3F1956'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M18.75 5.996l-13.5 13.5M18.75 19.496l-13.5-13.5" />
      </G>
      <Defs>
        <ClipPath id="clip0_4491_24261">
          <Path fill="#fff" transform="translate(0 .746)" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default CloseIcon;
