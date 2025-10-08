import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function MapPin({color = '#FECB26', ...props}: any) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16 2A11.013 11.013 0 005 13c0 9.413 10 16.521 10.426 16.819a1 1 0 001.148 0C17 29.52 27 22.413 27 13A11.012 11.012 0 0016 2zm0 7a4 4 0 110 8 4 4 0 010-8z"
        fill={color}
      />
    </Svg>
  );
}

export default MapPin;
