import * as React from "react"
import Svg, { Path, Mask, Circle } from "react-native-svg"

function StatusIcon(props) {
    return (
        <Svg
            width={61}
            height={60}
            viewBox="0 0 61 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <Path
                d="M22.18 31.999l6.984 6.285 13.968-12.571"
                stroke="#8BD086"
                strokeWidth={3.28571}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Mask id="a" fill="#fff">
                <Path d="M30.75 0A30 30 0 119.537 8.787L30.75 30V0z" />
            </Mask>
            <Path
                d="M30.75 0A30 30 0 119.537 8.787L30.75 30V0z"
                stroke={props?.color}
                strokeWidth={5.14286}
                mask="url(#a)"
            />
            <Circle cx={30.75} cy={30} r={25} fill={props?.color} />
        </Svg>
    )
}

export default StatusIcon
