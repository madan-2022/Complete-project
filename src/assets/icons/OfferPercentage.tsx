import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function OfferPercentage({color = '#1D8841', ...props}: any) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M8.948 2.063a1.991 1.991 0 012.967 0l.697.779a1.991 1.991 0 001.594.66l1.045-.058a1.991 1.991 0 012.098 2.099l-.058 1.044a1.992 1.992 0 00.66 1.593l.779.697a1.991 1.991 0 010 2.967l-.779.697a1.99 1.99 0 00-.66 1.594l.058 1.045a1.991 1.991 0 01-2.099 2.098l-1.044-.058a1.99 1.99 0 00-1.593.66l-.697.779a1.992 1.992 0 01-2.968 0l-.696-.779a1.991 1.991 0 00-1.594-.66l-1.046.058a1.992 1.992 0 01-2.097-2.099l.058-1.044a1.991 1.991 0 00-.66-1.593l-.779-.697a1.992 1.992 0 010-2.967l.779-.697a1.991 1.991 0 00.66-1.594l-.058-1.045a1.991 1.991 0 012.099-2.097l1.044.058a1.991 1.991 0 001.593-.66l.697-.779h0z"
        fill="#E4F6DD"
        stroke={color}
        strokeWidth={1.2}
      />
      <Path
        d="M7.943 7.873h.01v.01h-.01v-.01zm4.978 4.978h.01v.01h-.01v-.01z"
        stroke={color}
        strokeWidth={2.23993}
        strokeLinejoin="round"
      />
      <Path
        d="M13.418 7.375l-5.973 5.973"
        stroke={color}
        strokeWidth={1.49328}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default OfferPercentage;
