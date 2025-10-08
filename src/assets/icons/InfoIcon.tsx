import * as React from "react"
import Svg, { G, Circle, Path, Defs, ClipPath } from "react-native-svg"

function InfoIcon(props : any) {
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G clipPath="url(#clip0_6743_42810)">
        <Circle cx={9} cy={9} r={9} fill="#D9D9D9" />
        <Path
          d="M8 11.88a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0zm.11-6.755a1.018 1.018 0 011.981-.421c.044.136.06.28.044.421L9.742 9.07a.621.621 0 01-1.238 0L8.11 5.125z"
          fill="#3F1956"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_6743_42810">
          <Path fill="#fff" d="M0 0H18V18H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default InfoIcon
