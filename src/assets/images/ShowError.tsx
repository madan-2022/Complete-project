import * as React from "react"
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={props?.width ?? 132}
      height={props?.height ?? 132}
      viewBox="0 0 132 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M118.499 79L66.441 48.746l-51.94 29.99 51.94 29.987L118.5 79z"
        fill="#F5F9FF"
      />
      <Path
        d="M66.499 108.681l52-29.681v9.502l-52 29.498v-9.319z"
        fill="url(#paint0_linear_7001_17927)"
      />
      <Path
        d="M66.44 108.722L14.5 78.734V88l51.94 30v-9.278z"
        fill="url(#paint1_linear_7001_17927)"
      />
      <Path
        d="M76.366 72.49c5.485 3.319 5.513 8.701.065 12.02-5.45 3.32-14.314 3.32-19.8 0-5.484-3.319-5.514-8.7-.064-12.02 5.449-3.32 14.313-3.32 19.8 0z"
        fill="#E8EAFB"
      />
      <Path
        d="M59.55 15.45C45.672 23.46 34.452 42.9 34.499 58.87c.02 7.9 2.818 13.47 7.326 16.094l6.982 4.054c-4.507-2.621-7.31-8.187-7.326-16.092-.045-15.973 11.176-35.411 25.053-43.42 6.983-4.032 13.307-4.405 17.88-1.748l-6.98-4.06c-4.578-2.657-10.902-2.284-17.884 1.747v.005z"
        fill="#BD0000"
      />
      <Path
        d="M66.534 19.509c-13.877 8.01-25.096 27.449-25.053 43.42.045 15.92 11.342 22.355 25.215 14.344 13.88-8.015 25.102-27.45 25.055-43.37-.045-15.967-11.344-22.406-25.22-14.394h.003z"
        fill="#D71F34"
      />
      <Path
        d="M70.41 35.636c1.083-1.85 2.795-2.955 3.997-2.554l1.499.5c1.314.438 1.54 2.509.504 4.625-.843 1.721-2.262 2.942-3.469 3.102l-2.36 4.301 5.119 3.108c1.168.71 1.144 2.939-.054 4.98-1.161 1.977-2.999 3.052-4.175 2.473l-.112-.06-4.905-2.98-2.903 5.289c-.045.766-.292 1.639-.75 2.502-1.11 2.088-3.026 3.33-4.28 2.773l-.499-.223c-.611-.27-.979-.942-1.02-1.86-.04-.918.25-2.006.805-3.017l4.41-8.036-4.858-2.949-.106-.071c-1.06-.778-1-2.932.16-4.91 1.162-1.977 3-3.052 4.176-2.473l.11.062 4.645 2.819 3.963-7.22.103-.181z"
        fill="url(#paint2_linear_7001_17927)"
      />
      <Path
        d="M74.03 37.414l-13 22.661m0-15.156l13 7.65"
        stroke="url(#paint3_linear_7001_17927)"
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_7001_17927"
          x1={92.5863}
          y1={126.807}
          x2={92.5863}
          y2={84.86}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#fff" />
          <Stop offset={1} stopColor="#E7E9F7" />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_7001_17927"
          x1={60.3278}
          y1={66.0603}
          x2={56.972}
          y2={119.99}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#E6E7F0" />
          <Stop offset={0.794} stopColor="#E8EBFC" />
          <Stop offset={1} stopColor="#EBEDFF" />
        </LinearGradient>
        <LinearGradient
          id="paint2_linear_7001_17927"
          x1={66.7796}
          y1={33}
          x2={66.7796}
          y2={63.8281}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#CDCFD9" />
          <Stop offset={1} stopColor="#DEDEDE" />
        </LinearGradient>
        <LinearGradient
          id="paint3_linear_7001_17927"
          x1={67.5293}
          y1={41.1667}
          x2={74.0919}
          y2={52.5333}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#fff" />
          <Stop offset={1} stopColor="#F1F1F1" />
        </LinearGradient>
      </Defs>
    </Svg>
  )
}

export default SvgComponent
