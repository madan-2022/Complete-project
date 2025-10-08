import * as React from "react"
import Svg, { Path } from "react-native-svg"

function Camera(props:any) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M16.001 4.597h-2.079L12.9 3.064a.6.6 0 00-.499-.267h-4.8a.6.6 0 00-.499.267L6.08 4.597H4.001a1.8 1.8 0 00-1.8 1.8v8.4a1.8 1.8 0 001.8 1.8h12a1.8 1.8 0 001.8-1.8v-8.4a1.8 1.8 0 00-1.8-1.8zm.6 10.2a.6.6 0 01-.6.6h-12a.6.6 0 01-.6-.6v-8.4a.6.6 0 01.6-.6h2.4a.6.6 0 00.5-.267l1.021-1.533h4.157l1.023 1.533a.6.6 0 00.5.267h2.4a.6.6 0 01.6.6v8.4zm-6.6-7.8a3.3 3.3 0 100 6.6 3.3 3.3 0 000-6.6zm0 5.4a2.1 2.1 0 110-4.201 2.1 2.1 0 010 4.2z"
        fill="#fff"
      />
    </Svg>
  )
}

export default Camera
