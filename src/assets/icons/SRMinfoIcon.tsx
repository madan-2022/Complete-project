import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SRMinfoIcon(props) {
  return (
    <Svg
      width={20}
      height={21}
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M10 .75a9.75 9.75 0 109.75 9.75A9.76 9.76 0 0010 .75zm0 18a8.25 8.25 0 118.25-8.25A8.26 8.26 0 0110 18.75zM11.5 15a.75.75 0 01-.75.75 1.5 1.5 0 01-1.5-1.5V10.5a.75.75 0 110-1.5 1.5 1.5 0 011.5 1.5v3.75a.75.75 0 01.75.75zm-3-8.625a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z"
        fill="#3F1956"
      />
    </Svg>
  )
}

export default SRMinfoIcon
