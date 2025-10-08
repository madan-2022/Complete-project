import * as React from 'react';
import Svg, {G, Path, Defs} from 'react-native-svg';
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function ProfileBackButton(props: any) {
  return (
    <Svg
      width={50}
      height={50}
      viewBox="0 0 53 53"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G filter="url(#filter0_d_2924_51872)">
        <Path
          d="M20.622 4.27a10 10 0 0111.756 0l13.447 9.77a10 10 0 013.633 11.18L44.32 41.03a10 10 0 01-9.51 6.909H18.189a10 10 0 01-9.51-6.91L3.542 25.221a10 10 0 013.633-11.18l13.447-9.77z"
          fill="#E3D2EE"
        />
      </G>
      <G filter="url(#filter1_d_2924_51872)">
        <Path
          d="M30 19l-7 7.5 7 7.5"
          stroke="#3F1956"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          shapeRendering="crispEdges"
        />
      </G>
      <Defs></Defs>
    </Svg>
  );
}

export default ProfileBackButton;
