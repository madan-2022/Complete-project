import * as React from 'react';
import Svg, { Path, Line } from 'react-native-svg';

interface TriangledDashProps {
  /** Colour of triangles and dashes */
  color?: string;
  /** Height of the icon – width is always 100 % */
  size?: number;
  /** Stroke width for the dash line */
  strokeWidth?: number;
  /** Dash pattern */
  dashLength?: number;
  dashGap?: number;
}

const TriangledDash = ({
  color = '#F1F1F1',
  size = 20,
  strokeWidth = 2,
  dashLength = 4,
  dashGap = 4,
  ...props
}: TriangledDashProps) => {
  /*  ViewBox is 100 × 20.  Triangles each occupy 8 units,
      leaving 84 units for the dashed line (x = 8 … 92).      */
  const halfH = size / 2;

  return (
    <Svg
      width="100%"
      height={size}
      viewBox="0 0 100 20"
      fill="none"
      preserveAspectRatio="none" /* stretch to fit width */
      {...props}
    >
      {/* Left‑side, right‑facing triangle */}
      <Path d="M8 10 L0 4 L0 16 Z" fill={color} />

      {/* Right‑side, left‑facing triangle */}
      <Path d="M92 10 L100 4 L100 16 Z" fill={color} />

      {/* Dashed line spanning the gap */}
      <Line
        x1={8}
        x2={92}
        y1={halfH}
        y2={halfH}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={`${dashLength},${dashGap}`}
        strokeLinecap="butt"
      />
    </Svg>
  );
};

export default TriangledDash;
