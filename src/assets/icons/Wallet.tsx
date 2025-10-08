import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';

function SvgComponent({ color = '#333', ...props }) {
  return (
    <Svg
      width={19}
      height={18}
      viewBox="0 0 19 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Rect
        x={0.988281}
        y={3.96436}
        width={16.5468}
        height={13.2374}
        rx={4.13669}
        stroke={color}
        strokeWidth={1.24101}
      />
      <Path
        d="M15.053 4.378v0a3.035 3.035 0 00-3.647-2.972L4.291 2.87A4.137 4.137 0 00.988 6.922v2.833"
        stroke={color}
        strokeWidth={1.24101}
      />
      <Path
        d="M4.333 13.584h5"
        stroke={color}
        strokeWidth={1.24101}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M11.744 10.583c0-1.142.926-2.068 2.068-2.068h3.723v4.136h-3.723a2.068 2.068 0 01-2.068-2.068v0z"
        stroke={color}
        strokeWidth={1.24101}
      />
      <Path
        d="M13.917 10.667h.167"
        stroke={color}
        strokeWidth={1.24101}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default SvgComponent;
