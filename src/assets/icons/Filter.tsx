import * as React from "react"
import Svg, { Path } from "react-native-svg"
interface FilterProps {
  color?:string
}
function Filter({color="#fff",...props}:FilterProps) {
  return (
    <Svg
      width={20}
      height={22}
      viewBox="0 0 22 24"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M18.69 1H3.31C1.892 1 .711 2.222 1.061 3.66a10.968 10.968 0 002.01 4.156 10.364 10.364 0 003.5 2.878c1.054.529 1.864 1.568 1.864 2.793v8.17c0 .23.056.455.163.654.106.2.26.368.445.488a1.24 1.24 0 001.247.06l2.563-1.344c.213-.111.393-.282.518-.495.125-.212.191-.456.191-.705v-6.828c0-1.225.81-2.264 1.864-2.793a10.363 10.363 0 003.5-2.877 10.968 10.968 0 002.012-4.158C21.286 2.222 20.104 1 18.69 1z"
        stroke={color}
        strokeWidth={2}
      />
    </Svg>
  )
}

export default Filter
