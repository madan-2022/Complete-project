import * as React from "react"
import Svg, { Circle, Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Circle
        cx={3.30935}
        cy={3.30935}
        r={3.30935}
        transform="matrix(-1 0 0 1 13.237 2.482)"
        stroke="#333"
        strokeWidth={1.24101}
      />
      <Path
        d="M4.137 14.01c0-.711.447-1.346 1.118-1.585v0a13.895 13.895 0 019.347 0v0c.67.239 1.117.874 1.117 1.586v1.088c0 .982-.87 1.737-1.842 1.598l-.79-.113c-2.095-.299-4.223-.299-6.318 0l-.79.113A1.614 1.614 0 014.137 15.1v-1.088z"
        stroke="#333"
        strokeWidth={1.24101}
      />
    </Svg>
  )
}

export default SvgComponent
