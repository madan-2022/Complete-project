import * as React from "react"
import Svg, { Path } from "react-native-svg"

function UpButton(props) {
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
        d="M4 16.09l7.5-7.174L19 16.09"
        stroke="#3F1956"
        strokeWidth={1.95652}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default UpButton
