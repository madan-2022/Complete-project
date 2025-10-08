import * as React from "react"
import Svg, { G, Rect, Defs } from "react-native-svg"
/* SVGR has dropped some elements not supported by react-native-svg: filter */
interface ProfilePlaceholderBackgroundProps{
  color: string
}
function ProfilePlaceholderBackground({color="#A070BC", ...props}: ProfilePlaceholderBackgroundProps ) {
  return (
    <Svg
      width={49}
      height={50}
      viewBox="0 0 49 50"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G filter="url(#filter0_d_4339_47176)" shapeRendering="crispEdges">
        <Rect
          x={4}
          y={2.5}
          width={41}
          height={41}
          rx={20.5}
          fill={color}
          fillOpacity={0.63}
        />
        <Rect x={4.5} y={3} width={40} height={40} rx={20} stroke="#FFFCF2" />
      </G>
      <Defs></Defs>
    </Svg>
  )
}

export default ProfilePlaceholderBackground
