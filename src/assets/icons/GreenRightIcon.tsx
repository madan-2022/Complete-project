import * as React from "react"
import Svg, { Circle, G, Path, Defs, ClipPath } from "react-native-svg"

function GreenRightIcon(props : any) {
  return (
    <Svg
      width={56}
      height={56}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Circle cx={28} cy={28} r={28} fill="#EAFFE0" />
      <G clipPath="url(#clip0_3768_120038)">
        <Path
          d="M21.125 29.25l4.375 4.375 10-10"
          stroke="#2F9400"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Path
        d="M51.333 28c0 12.886-10.447 23.333-23.333 23.333C15.113 51.333 4.666 40.886 4.666 28 4.666 15.113 15.113 4.666 28 4.666c12.886 0 23.333 10.447 23.333 23.334zM9.36 28c0 10.294 8.346 18.64 18.64 18.64S46.64 38.293 46.64 28 38.293 9.36 28 9.36 9.36 17.706 9.36 28z"
        fill="#24174C"
        fillOpacity={0.12}
      />
      <Path
        d="M51.333 28c0 12.886-10.447 23.333-23.333 23.333C15.113 51.333 4.666 40.886 4.666 28 4.666 15.113 15.113 4.666 28 4.666c12.886 0 23.333 10.447 23.333 23.334zM9.36 28c0 10.294 8.346 18.64 18.64 18.64S46.64 38.293 46.64 28 38.293 9.36 28 9.36 9.36 17.706 9.36 28z"
        fill="#2F9400"
      />
      <Defs>
        <ClipPath id="clip0_3768_120038">
          <Path fill="#fff" transform="translate(18 18)" d="M0 0H20V20H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default GreenRightIcon
