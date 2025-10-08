import * as React from "react"
import Svg, { Rect, Path } from "react-native-svg"

function TimerIcon(props: any) {
  return (
    <Svg
      width={32}
      height={33}
      viewBox="0 0 32 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect y={0.5} width={32} height={32} rx={4} fill="#F2E8FF" />
      <Path
        d="M24.745 16.898a8.676 8.676 0 11-9.388-9.388.669.669 0 11.11 1.333 7.343 7.343 0 107.945 7.945.669.669 0 111.333.11zm-9.333-5.388v4.667a.666.666 0 00.667.666h4.666a.666.666 0 100-1.333h-4v-4a.667.667 0 10-1.333 0zm3.333-2a1 1 0 100-2 1 1 0 000 2zm3 2a1 1 0 100-2 1 1 0 000 2zm2 3a1 1 0 100-2 1 1 0 000 2z"
        fill="#3F1956"
      />
    </Svg>
  )
}

export default TimerIcon
