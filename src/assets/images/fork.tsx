import * as React from "react"
import Svg, { Path } from "react-native-svg"

const Food = (props) => {
  return (
    <Svg
      width={18}
      height={18}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M2.063 7.438a4.075 4.075 0 010-5.813L9 8.563l2.313 2.312 3.562 3.563c.625.624.625 1.562 0 2.187-.625.625-1.75.625-2.313-.125L10 13.312c-.625-.812-1.75-1.062-2.75-.687L2.062 7.437zM11.313 6.563l3.374-3.375"
        stroke="#F6B333"
        strokeWidth={1.4}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9.938 9.5c.25-.063.437-.063.687-.125.813-.063 1.75-.5 2.688-1.438l3.062-3.062M5.686 11.063l-4.375 3.562c-.687.5-.75 1.5-.125 2.063.625.625 1.563.5 2.063-.125l3.562-4.438M13 1.5L9.875 4.563C8.937 5.5 8.437 6.438 8.437 7.25c0 .25-.062.438-.124.688"
        stroke="#F6B333"
        strokeWidth={1.4}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default Food
