import * as React from "react"
import Svg, { Path } from "react-native-svg"
interface ArrowRightProps {
    color?:string
}
function ArrowRight({color = '#3F1956',...props}: ArrowRightProps) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
    //   xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M20.78 12.531l-6.75 6.75a.75.75 0 11-1.06-1.061l5.47-5.47H3.75a.75.75 0 110-1.5h14.69l-5.47-5.469a.75.75 0 111.06-1.061l6.75 6.75a.748.748 0 010 1.061z"
        fill={color}
      />
    </Svg>
  )
}

export default ArrowRight
