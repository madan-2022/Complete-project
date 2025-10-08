import * as React from "react"
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg"

function SvgComponent(props) {
  return (
    <Svg
      width={245}
      height={241}
      viewBox="0 0 245 241"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M241.001 213l-48.164 23.99a5.813 5.813 0 01-5.826.013L-12.09 122.251c-3.875-2.233-3.88-7.822-.01-10.063l45.986-22.494a5.808 5.808 0 015.761-.035l201.28 113.256c3.914 2.203 3.956 7.825.074 10.085z"
        fill="url(#paint0_linear_4238_38240)"
      />
      <Path
        d="M244.884 88.736l-51.941-29.989-51.941 29.99 51.941 29.987 51.941-29.988z"
        fill="#F5F9FF"
      />
      <Path
        d="M192.943 118.724l51.941-29.988V211l-51.941 29.804v-122.08z"
        fill="url(#paint1_linear_4238_38240)"
      />
      <Path
        d="M192.942 118.724l-51.941-29.988V210.5l51.941 30V118.724z"
        fill="url(#paint2_linear_4238_38240)"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_4238_38240"
          x1={16.667}
          y1={105.667}
          x2={154.944}
          y2={77.6648}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#fff" stopOpacity={0.4} />
          <Stop offset={1} stopColor="#E8EBFC" stopOpacity={0.5} />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_4238_38240"
          x1={219.001}
          y1={225.5}
          x2={219.001}
          y2={105.5}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#fff" />
          <Stop offset={1} stopColor="#E7E9F7" />
        </LinearGradient>
        <LinearGradient
          id="paint2_linear_4238_38240"
          x1={186.829}
          y1={52.8221}
          x2={160.595}
          y2={201.607}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#E6E7F0" />
          <Stop offset={0.794} stopColor="#E8EBFC" />
          <Stop offset={1} stopColor="#EBEDFF" />
        </LinearGradient>
      </Defs>
    </Svg>
  )
}

export default SvgComponent
