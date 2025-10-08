import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M7.5 3h-2a2 2 0 00-2 2v2M17.5 3h2a2 2 0 012 2v2M16.5 8v2M8.5 8v2M9.5 16s1 1 3 1 3-1 3-1M12.5 8v5h-1M7.5 21h-2a2 2 0 01-2-2v-2M17.5 21h2a2 2 0 002-2v-2"
        stroke="#BD5200"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default SvgComponent
