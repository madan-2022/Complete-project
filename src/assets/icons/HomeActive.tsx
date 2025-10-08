import * as React from "react"
import Svg, { Path } from "react-native-svg"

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
      <Path
        d="M2.068 9.05a3.31 3.31 0 011.26-2.597l4.55-3.593a3.31 3.31 0 014.1 0l4.551 3.593a3.31 3.31 0 011.259 2.597v5.429a3.31 3.31 0 01-3.31 3.309h-1.24a.827.827 0 01-.828-.827v-2.482c0-.914-.74-1.655-1.655-1.655H9.101c-.914 0-1.655.74-1.655 1.655v2.482c0 .457-.37.827-.827.827H5.378a3.31 3.31 0 01-3.31-3.31V9.05z"
        fill="#D71F34"
        stroke="#D71F34"
        strokeWidth={1.24101}
      />
    </Svg>
  )
}

export default SvgComponent
