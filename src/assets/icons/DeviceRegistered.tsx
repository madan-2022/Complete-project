import * as React from 'react';
import Svg, {SvgProps, Path} from 'react-native-svg';
const DeviceRegistered = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={14}
    height={22}
    fill="none"
    {...props}>
    <Path
      fill="#fff"
      d="M11.5.5h-9A2.25 2.25 0 0 0 .25 2.75v16.5A2.25 2.25 0 0 0 2.5 21.5h9a2.25 2.25 0 0 0 2.25-2.25V2.75A2.25 2.25 0 0 0 11.5.5ZM1.75 5h10.5v12H1.75V5Zm.75-3h9a.75.75 0 0 1 .75.75v.75H1.75v-.75A.75.75 0 0 1 2.5 2Zm9 18h-9a.75.75 0 0 1-.75-.75v-.75h10.5v.75a.75.75 0 0 1-.75.75Z"
    />
  </Svg>
);
export default DeviceRegistered;
