import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

function WarningIcon(props: any) {
    const { height = 50, width = 50 } = props;
    return (
        <Svg
            width={width}
            height={height}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            {/* Triangle */}
            <Path
                d="M32 4C33.2 4 34.3 4.64 34.89 5.67L62.3 53.51C63.1 54.88 62.57 56.61 61.21 57.41C60.77 57.67 60.27 57.8 59.76 57.8H4.24C2.57 57.8 1.24 56.47 1.24 54.8C1.24 54.29 1.37 53.79 1.63 53.35L29.11 5.67C29.7 4.64 30.8 4 32 4Z"
                fill={props?.color}
            />
            {/* Exclamation mark line */}
            <Path
                d="M29 20H35V38H29V20Z"
                fill="white"
            />
            {/* Exclamation mark dot */}
            <Path
                d="M29 44H35V50H29V44Z"
                fill="white"
            />
        </Svg>
    );
}

export default WarningIcon;
