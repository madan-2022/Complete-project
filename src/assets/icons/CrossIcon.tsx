import * as React from "react"
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg"
interface CrossIconProps{
    color?: string
}
function CrossIcon({color = '#fff', ...props} : CrossIconProps) {
    return (
        <Svg
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <G
                clipPath="url(#clip0_2695_34475)"
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <Path d="M18.75 5.25l-13.5 13.5M18.75 18.75L5.25 5.25" />
            </G>
            <Defs>
                <ClipPath id="clip0_2695_34475">
                    <Path fill={color} d="M0 0H24V24H0z" />
                </ClipPath>
            </Defs>
        </Svg>
    )
}

export default CrossIcon
