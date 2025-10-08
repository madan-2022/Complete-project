import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
interface AutoFinaceIconProps {
  color?: string; // Add color prop
}
function AutoFinaceIcon({color = '#3F1956', ...props}: AutoFinaceIconProps) {
  return (
    <Svg
      width={42}
      height={30}
      viewBox="0 0 42 30"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M32.325 10.499l-.402-.144-3.405-6.383A7.5 7.5 0 0021.9 0h-8.574A7.5 7.5 0 006.21 5.13L4.587 9.997A7.5 7.5 0 000 16.909v3.339c0 2.13 1.269 3.96 3.09 4.784a5.999 5.999 0 0011.721.465h12.378a6 6 0 0011.721-.465A5.25 5.25 0 0042 20.248V19.23a7.499 7.499 0 00-4.986-7.064l-4.53-1.611v-.057h-.159zm-18.999-7.5H16.5v7.5H7.581l1.473-4.422A4.5 4.5 0 0113.326 3zM19.5 3h2.4a4.5 4.5 0 013.972 2.382l2.73 5.118H19.5v-7.5zm12.309 10.5l4.2 1.493A4.5 4.5 0 0139 19.231v1.017c0 .525-.18 1.008-.48 1.392a6 6 0 00-11.331.857H14.811A6 6 0 003.48 21.64 2.24 2.24 0 013 20.248v-3.339c0-1.35.6-2.58 1.56-3.41h27.249zM6 23.996a3 3 0 116 0 3 3 0 01-6 0zm27-3a3 3 0 012.121 5.121c-.562.563-2.121.879-2.121.879s-1.559-.316-2.121-.879A3 3 0 0133 20.998z"
        fill={color}
      />
    </Svg>
  );
}

export default AutoFinaceIcon;
