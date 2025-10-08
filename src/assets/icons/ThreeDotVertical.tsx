import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function ThreeDotVertical({color = '#000', ...props}: any) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      color={color}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M13.125 12a1.125 1.125 0 11-2.25 0 1.125 1.125 0 012.25 0zM12 6.75a1.125 1.125 0 100-2.25 1.125 1.125 0 000 2.25zm0 10.5a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25z"
        fill={color}
      />
    </Svg>
  );
}

export default ThreeDotVertical;
