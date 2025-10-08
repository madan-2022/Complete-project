import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function EditBoxIcon(props:any) {
  return (
    <Svg
      width={24}
      height={25}
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G
        clipPath="url(#clip0_4349_120580)"
        stroke="#fff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M12 14.754H9v-3l9-9 3 3-9 9zM15.75 5.004l3 3" />
        <Path d="M20.25 11.004v8.25a.75.75 0 01-.75.75h-15a.75.75 0 01-.75-.75v-15a.75.75 0 01.75-.75h8.25" />
      </G>
      <Defs>
        <ClipPath id="clip0_4349_120580">
          <Path fill="#fff" transform="translate(0 .676)" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default EditBoxIcon
