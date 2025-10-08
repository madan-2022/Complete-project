import * as React from "react"
import Svg, { Path } from "react-native-svg"
interface SearchProps{
  width?:number,
  height?:number,
}
function Search({width = 23, height = 23,...props}:SearchProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 27 27"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M25 25l-5.55-5.55m0 0A10.224 10.224 0 008.31 2.779a10.222 10.222 0 1011.14 16.673z"
        stroke="#fff"
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default Search
