import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function GoToIcon(props:any) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G
        clipPath="url(#clip0_679_6051)"
        stroke="#3F1956"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M5 15L15 5M6.875 5H15v8.125" />
      </G>
      <Defs>
        <ClipPath id="clip0_679_6051">
          <Path fill="#fff" d="M0 0H20V20H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default GoToIcon
