import * as React from "react"
import Svg, { Path } from "react-native-svg"
interface FinancialProductProps{
  color:string
}
function FinancialProduct({color = '#3F1956', ...props} : FinancialProductProps) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M1 4.6A3.6 3.6 0 014.6 1h10.8A3.6 3.6 0 0119 4.6v4.5H1V4.6z"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M15.85 14.05h-2.7"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <Path
        d="M10 9.1h9v6.3a3.6 3.6 0 01-3.6 3.6H10m0-9.9V19m0-9.9H1v6.3A3.6 3.6 0 004.6 19H10"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4.15 15.4l1.35-1.35m0 0l1.35-1.35M5.5 14.05l1.35 1.35M5.5 14.05L4.15 12.7"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  )
}

export default FinancialProduct
