import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function Shield(props) {
  return (
    <Svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M22.184 5H5.82a1.636 1.636 0 00-1.636 1.636v6.01c0 9.166 7.754 12.206 9.306 12.723.332.112.692.112 1.023 0 1.555-.517 9.307-3.557 9.307-12.722v-6.01A1.636 1.636 0 0022.184 5zm0 7.649c0 8.02-6.786 10.7-8.182 11.166-1.384-.461-8.182-3.139-8.182-11.166V6.636h16.364v6.013z"
        fill="#fff"
      />
    </Svg>
  );
}

export default Shield;
