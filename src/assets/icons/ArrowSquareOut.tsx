import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function ArrowSquareOut({color = '#3F1956', ...props}) {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M28 13a1 1 0 01-2 0V7.415l-8.291 8.293a1 1 0 11-1.415-1.415L24.585 6H19a1 1 0 110-2h8a1 1 0 011 1v8zm-5 3a1 1 0 00-1 1v9H6V10h9a1 1 0 100-2H6a2 2 0 00-2 2v16a2 2 0 002 2h16a2 2 0 002-2v-9a1 1 0 00-1-1z"
        fill={color}
      />
    </Svg>
  );
}

export default ArrowSquareOut;
