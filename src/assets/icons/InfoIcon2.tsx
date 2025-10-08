import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect
        x={1.33301}
        y={1.3335}
        width={13.3333}
        height={13.3333}
        rx={6.66667}
        stroke="gray"
      />
      <Path
        d="M8.333 11.334v-4M7 7.333h1.333M8.333 5.333v-.667"
        stroke="gray"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default SvgComponent
