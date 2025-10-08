import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function PrimaryInfoIcon({color = '#3F1956', ...props}: any) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M10 1.875A8.125 8.125 0 1018.125 10 8.133 8.133 0 0010 1.875zm0 15A6.875 6.875 0 1116.875 10 6.883 6.883 0 0110 16.875zm1.25-3.125a.624.624 0 01-.625.625 1.25 1.25 0 01-1.25-1.25V10a.625.625 0 010-1.25 1.25 1.25 0 011.25 1.25v3.125a.624.624 0 01.625.625zm-2.5-7.188a.938.938 0 111.875 0 .938.938 0 01-1.875 0z"
        fill={color}
      />
    </Svg>
  );
}

export default PrimaryInfoIcon;
