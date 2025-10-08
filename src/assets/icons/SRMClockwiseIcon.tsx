import * as React from "react"
import Svg, { Path } from "react-native-svg"

function SRMClockwiseIcon(props) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M12.75 7.5v4.075l3.387 2.031a.75.75 0 01-.773 1.287l-3.75-2.25a.75.75 0 01-.363-.644V7.5a.75.75 0 111.5 0zM21 5.25a.75.75 0 00-.75.75v1.687a40.704 40.704 0 00-1.886-2.047 9 9 0 10-.187 12.91.75.75 0 10-1.031-1.092A7.5 7.5 0 1117.3 6.693 42.171 42.171 0 0119.407 9H17.25a.75.75 0 100 1.5H21a.75.75 0 00.75-.75V6a.75.75 0 00-.75-.75z"
        fill="#fff"
      />
    </Svg>
  )
}

export default SRMClockwiseIcon
