import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"

function NotePencilIcon(props) {
  return (
    <Svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G
        clipPath="url(#clip0_4491_25022)"
        stroke="#919191"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M12.5 14.078h-3v-3l9-9 3 3-9 9zM16.25 4.328l3 3" />
        <Path d="M20.75 10.328v8.25a.75.75 0 01-.75.75H5a.75.75 0 01-.75-.75v-15a.75.75 0 01.75-.75h8.25" />
      </G>
      <Defs>
        <ClipPath id="clip0_4491_25022">
          <Path fill="#fff" transform="translate(.5)" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default NotePencilIcon
