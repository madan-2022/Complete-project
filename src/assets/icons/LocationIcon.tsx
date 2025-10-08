import * as React from "react"
import Svg, { G, Rect, Path, Defs, ClipPath } from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */

function LocationIcon(props:any) {
  return (
    <Svg
      width={60}
      height={60}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G filter="url(#filter0_d_679_6016)">
        <Rect x={12} y={9} width={36} height={36} rx={6} fill="#3F1956" />
      </G>
      <G
        clipPath="url(#clip0_679_6016)"
        stroke="#fff"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M30 36.75v-3M30 35.25a8.25 8.25 0 100-16.5 8.25 8.25 0 000 16.5zM30 17.25v3M20.25 27h3M39.75 27h-3" />
        <Path d="M30 30a3 3 0 100-6 3 3 0 000 6z" />
      </G>
      <Defs>
        <ClipPath id="clip0_679_6016">
          <Path fill="#fff" transform="translate(18 15)" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default LocationIcon
