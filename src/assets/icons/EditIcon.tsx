import * as React from "react"
import Svg, { G, Path, Defs, ClipPath, SvgProps } from "react-native-svg"
interface EditIconProps extends SvgProps {
  color?: string; // Add color prop
}
function EditIcon({ color = "#3F1956", ...props }: EditIconProps) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <G
        clipPath="url(#clip0_4339_44895)"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d="M8.69 20.25H4.5a.75.75 0 01-.75-.75v-4.19a.75.75 0 01.22-.53L15.53 3.22a.75.75 0 011.06 0l4.19 4.186a.75.75 0 010 1.06L9.22 20.032a.75.75 0 01-.53.22zM12.75 6L18 11.25" />
      </G>
      <Defs>
        <ClipPath id="clip0_4339_44895">
          <Path fill="#fff" d="M0 0H24V24H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  )
}

export default EditIcon
 