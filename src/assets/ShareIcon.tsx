import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
interface ShareIconProps{
  color: string;
}
function ShareIcon({color = '#3F1956',...props}) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M13.75 12.499a3.118 3.118 0 00-2.235.944l-3.602-2.315a3.11 3.11 0 000-2.26l3.602-2.314a3.125 3.125 0 10-.677-1.05L7.237 7.817a3.125 3.125 0 100 4.361l3.601 2.315a3.125 3.125 0 102.913-1.995zm0-10a1.875 1.875 0 110 3.75 1.875 1.875 0 010-3.75zM5 11.874a1.875 1.875 0 110-3.75 1.875 1.875 0 010 3.75zm8.75 5.625a1.875 1.875 0 110-3.75 1.875 1.875 0 010 3.75z"
        fill={color}
      />
    </Svg>
  );
}

export default ShareIcon;
