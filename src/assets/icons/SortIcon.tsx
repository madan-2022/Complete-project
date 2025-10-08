import * as React from "react"
import Svg, { Circle, Path } from "react-native-svg"
interface SortIconProps{
  color?:string
}
function SortIcon({color = '#fff', ...props}: SortIconProps) {
  return (
    <Svg
      width={25}
      height={18}
      viewBox="0 0 27 20"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Circle cx={7} cy={4} r={4} fill={color} />
      <Circle cx={21} cy={16} r={4} fill={color} />
      <Path
        d="M15 4h10M2 16h10"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Svg>
  )
}

export default SortIcon
