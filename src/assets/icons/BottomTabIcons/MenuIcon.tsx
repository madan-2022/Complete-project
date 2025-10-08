import * as React from "react";
import Svg, { Path } from "react-native-svg";

interface MenuIconProps {
  color?: string; // Add color prop
}

function MenuIcon({ color = "#9498A9" }: MenuIconProps) {
  return (
    <Svg
      width={25}
      height={23}
      viewBox="0 0 36 37"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
    >
      <Path
        d="M10.5 9.754a4.5 4.5 0 00-4.5 4.5h24a4.5 4.5 0 00-4.5-4.5h-15zm0 18a4.5 4.5 0 01-4.5-4.5h24a4.5 4.5 0 01-4.5 4.5h-15zm-6-10.5a1.5 1.5 0 100 3h27a1.5 1.5 0 100-3h-27z"
        fill={color} // Use color prop
      />
    </Svg>
  );
}

export default MenuIcon;
