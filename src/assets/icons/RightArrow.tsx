import * as React from "react"
import Svg, { Path } from "react-native-svg"
interface RightArrowProps {
  color?: string;
}
function RightArrow({ color = "#3F1956" , ...props}: RightArrowProps) {
  return (
    <Svg
      width={11}
      height={20}
      viewBox="0 0 11 20"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M2 18l7-8-7-8"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default RightArrow
