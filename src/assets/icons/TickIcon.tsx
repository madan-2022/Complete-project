import * as React from "react"
import Svg, { Path } from "react-native-svg"
interface TickIconProps  {
    color?: string; // Add color prop
    width?:any;
    height?:any;
  }
function TickIcon({ color = "#fff",width= 12,height=10,  ...props }: TickIconProps) {
    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 12 10"
            fill="none"
            // xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <Path
                d="M1 5.125l3.333 3.75L11 1.375"
                stroke={color}
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    )
}

export default TickIcon
