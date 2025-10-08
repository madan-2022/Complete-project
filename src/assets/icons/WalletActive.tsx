import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={21}
      height={20}
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.166 5a4.167 4.167 0 00-4.167 4.167v5a4.167 4.167 0 004.167 4.166h8.333a4.167 4.167 0 004.162-3.958h-3.745a2.708 2.708 0 010-5.417h3.745A4.167 4.167 0 0014.499 5H6.166zm8.75 5.208h3.75v2.917h-3.75a1.458 1.458 0 110-2.917zm-9.584 3.75a.625.625 0 000 1.25h5a.625.625 0 000-1.25h-5zm9.584-2.916a.625.625 0 100 1.25h.166a.625.625 0 000-1.25h-.166z"
        fill="#D71F34"
      />
      <Path
        d="M16.572 4.16a3.684 3.684 0 00-4.205-2.35L5.2 3.286a4.79 4.79 0 00-3.345 2.6 5.408 5.408 0 014.31-2.136H14.5a5.4 5.4 0 012.073.41z"
        fill="#D71F34"
      />
    </Svg>
  )
}

export default SvgComponent
