import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function PencilIcon({color = '#3F1956', ...props}: any) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M21.31 6.88l-4.188-4.19a1.5 1.5 0 00-2.122 0L3.44 14.25A1.487 1.487 0 003 15.312v4.19A1.5 1.5 0 004.5 21h4.19a1.487 1.487 0 001.06-.44l11.56-11.56a1.5 1.5 0 000-2.122zM8.69 19.5H4.5v-4.189l8.25-8.25 4.19 4.19-8.25 8.25zM18 10.19L13.81 6l2.25-2.25 4.19 4.19L18 10.19z"
        fill={color}
      />
    </Svg>
  );
}

export default PencilIcon;
