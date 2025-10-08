import * as React from "react"
import Svg, { Path } from "react-native-svg"

function DownButton(props) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M4 7.91l7.5 7.174L19 7.91"
        stroke="#3F1956"
        strokeWidth={1.95652}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default DownButton
