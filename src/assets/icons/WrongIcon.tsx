import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
interface WrongIconProps {
  color?: string;
  width?:number
  height?: number
}
function WrongIcon ({ color = "#F25F7A", width= 24, height= 24 }: WrongIconProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      // {...props}
    >
      <G
        clipPath="url(#clip0_5096_7659)"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M18.75 5.25l-13.5 13.5M18.75 18.75L5.25 5.25" />
      </G>
      <Defs>
        <ClipPath id="clip0_5096_7659">
          <Path fill="#fff" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default WrongIcon;
