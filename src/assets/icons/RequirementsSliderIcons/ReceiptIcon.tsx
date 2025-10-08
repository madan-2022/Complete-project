import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';

function ReceiptIcon(props) {
  return (
    <Svg
      width={27}
      height={27}
      viewBox="0 0 27 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G
        clipPath="url(#clip0_5629_10264)"
        stroke="#fff"
        strokeWidth={1.63636}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M8.186 11.219h9.818M8.186 14.484h9.818M3.277 21.848V6.303a.818.818 0 01.819-.819h18a.818.818 0 01.818.819v15.545l-3.273-1.636-3.273 1.636-3.272-1.636-3.273 1.636-3.273-1.636-3.273 1.636z" />
      </G>
      <Defs>
        <ClipPath id="clip0_5629_10264">
          <Path
            fill="#fff"
            transform="translate(.006 .578)"
            d="M0 0H26.1818V26.1818H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default ReceiptIcon;
