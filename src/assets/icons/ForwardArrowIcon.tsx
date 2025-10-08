import * as React from "react"
import Svg, { Path } from "react-native-svg"

function ForwardArrowIcon(props:any) {
  return (
    <Svg
      width={11}
      height={20}
      viewBox="0 0 11 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M2 17.875l7-8-7-8"
        stroke="#3F1956"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default ForwardArrowIcon
