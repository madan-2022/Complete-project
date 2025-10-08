import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
interface ShareIconProps {
  color?: any;
}
function ShareIcon({color = '#3F1956', ...props}: ShareIconProps) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      //   xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16.5 15.003a3.739 3.739 0 00-2.684 1.133L9.494 13.36c.34-.872.34-1.84 0-2.712l4.322-2.777a3.75 3.75 0 10-.812-1.261L8.682 9.386a3.75 3.75 0 100 5.234l4.322 2.777a3.75 3.75 0 103.495-2.394zm0-12a2.25 2.25 0 110 4.5 2.25 2.25 0 010-4.5zM6 14.253a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5zm10.5 6.75a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5z"
        fill={color}
      />
    </Svg>
  );
}

export default ShareIcon;
