import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={25}
      height={24}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M12.5 12h.005m4.995 0h.005M7.5 12h.005M5.7 7h13.6c1.12 0 1.68 0 2.108.218a2 2 0 01.874.874c.218.428.218.988.218 2.108v3.6c0 1.12 0 1.68-.218 2.108a2 2 0 01-.874.874C20.98 17 20.42 17 19.3 17H5.7c-1.12 0-1.68 0-2.108-.218a2 2 0 01-.874-.874C2.5 15.48 2.5 14.92 2.5 13.8v-3.6c0-1.12 0-1.68.218-2.108a2 2 0 01.874-.874C4.02 7 4.58 7 5.7 7zm7.05 5a.25.25 0 11-.5 0 .25.25 0 01.5 0zm5 0a.25.25 0 11-.5 0 .25.25 0 01.5 0zm-10 0a.25.25 0 11-.5 0 .25.25 0 01.5 0z"
        stroke="#BD5200"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}

export default SvgComponent;
