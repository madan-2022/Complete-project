import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function MobileIcon(props : any) {
  return (
    <Svg
      width={44}
      height={44}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect width={44} height={44} rx={10} fill="#3C1053" fillOpacity={0.7} />
      <Path
        d="M26.5 11.5h-9a2.25 2.25 0 00-2.25 2.25v16.5a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-16.5a2.25 2.25 0 00-2.25-2.25zM16.75 16h10.5v12h-10.5V16zm.75-3h9a.75.75 0 01.75.75v.75h-10.5v-.75a.75.75 0 01.75-.75zm9 18h-9a.75.75 0 01-.75-.75v-.75h10.5v.75a.75.75 0 01-.75.75z"
        fill="#fff"
      />
    </Svg>
  )
}

export default MobileIcon
