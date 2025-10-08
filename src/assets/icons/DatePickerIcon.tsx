import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function DatePickerIcon(props : any) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G
        clipPath="url(#clip0_4349_120722)"
        stroke="#3F1956"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M19.5 3.758h-15a.75.75 0 00-.75.75v15c0 .414.336.75.75.75h15a.75.75 0 00.75-.75v-15a.75.75 0 00-.75-.75zM16.5 2.258v3M7.5 2.258v3M3.75 8.258h16.5" />
      </G>
      <Defs>
        <ClipPath id="clip0_4349_120722">
          <Path fill="#fff" transform="translate(0 .008)" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default DatePickerIcon
