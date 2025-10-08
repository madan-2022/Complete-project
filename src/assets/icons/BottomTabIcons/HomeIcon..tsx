import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';

interface HomeIconProps extends SvgProps {
  color?: string; // Add color prop
}

function HomeIcon({ color = '#9498A9', ...props }: HomeIconProps) {
  return (
    <Svg
      width={25}
      height={23}
      viewBox="0 0 20 22"
      fill="none"
      {...props} // Spread any additional props here
    >
      <Path
        d="M11.431 1.292A2.167 2.167 0 0010 .754c-.528 0-1.039.192-1.432.538L.71 8.212a2.103 2.103 0 00-.524.707C.063 9.19 0 9.48 0 9.774v9.88c0 .556.226 1.09.628 1.485.401.394.947.615 1.515.615H5c.568 0 1.113-.221 1.515-.615a2.08 2.08 0 00.628-1.486v-5.601c0-.186.075-.364.21-.495a.721.721 0 01.504-.205h4.286c.19 0 .371.073.505.205.134.131.21.31.21.495v5.601c0 .558.225 1.092.627 1.486.402.394.947.615 1.515.615h2.857c.569 0 1.114-.221 1.515-.615A2.08 2.08 0 0020 19.653v-9.88c0-.294-.063-.585-.186-.854a2.103 2.103 0 00-.524-.707l-7.857-6.92h-.002z"
        fill={color} // Use color prop
      />
    </Svg>
  );
}

export default HomeIcon;
