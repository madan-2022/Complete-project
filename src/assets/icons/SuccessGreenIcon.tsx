import * as React from 'react';
import Svg, {Circle, Path} from 'react-native-svg';

function SuccessGreenIcon(props) {
  return (
    <Svg
      width={38}
      height={38}
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Circle cx={21} cy={21} r={20} stroke="#8BD086" strokeWidth={2} />
      <Path
        d="M14 21.2l4.667 4.2L28 17"
        stroke="#4BB543"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default SuccessGreenIcon;
