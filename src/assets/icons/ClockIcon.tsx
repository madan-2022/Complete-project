import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function ClockIcon(props:any) {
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
        clipPath="url(#clip0_679_6041)"
        stroke="#B5B5B5"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <Path d="M12 6.75V12h5.25" />
      </G>
      <Defs>
        <ClipPath id="clip0_679_6041">
          <Path fill="#fff" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default ClockIcon
