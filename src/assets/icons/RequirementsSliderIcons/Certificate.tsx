import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function Certificate(props) {
  return (
    <Svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M14.002 20.544h-9a.818.818 0 01-.818-.819V6.636a.818.818 0 01.818-.819h18c.217 0 .425.087.578.24.154.153.24 5.079.24 5.296M8.274 14.816h4.091m-4.09-3.272h4.09m3.273 6.136l2.74 2.864 6.26-6.546"
        stroke="#fff"
        strokeWidth={1.63636}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default Certificate;
