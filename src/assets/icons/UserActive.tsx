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
        fill="#D71F34"
      />
      <Path
        d="M4.137 14.011c0-.712.447-1.347 1.118-1.586a13.895 13.895 0 019.347 0c.67.24 1.117.874 1.117 1.586V15.1c0 .982-.87 1.737-1.842 1.598l-.79-.113c-2.095-.3-4.223-.3-6.318 0l-.79.113A1.614 1.614 0 014.137 15.1V14.01z"
        fill="#D71F34"
      />
    </Svg>
  )
}

export default SvgComponent
