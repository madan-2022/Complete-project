import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

interface RightSideArrowProps {
  /** Stroke colour of the arrow */
  color?: string;
  /** Height of the icon ( width scales automatically ) */
  size?: number;
  /** Thickness of the stroke */
  strokeWidth?: number;
  /** Draw the little vertical bar on the very left? */
  withVerticalBar?: boolean;
}

const RightSideArrow = ({
  color = '#3F1956',
  size = 19,
  strokeWidth = 1.5,
  withVerticalBar = false,
  ...props
}: RightSideArrowProps) => {
  // View‑box is 24 × 20; keep the original aspect ratio
  const width = (24 / 20) * size;

  return (
    <Svg width={width} height={size} viewBox="0 0 24 20" fill="none" {...props}>
      {/* Optional vertical bar ┃ */}
      {withVerticalBar && (
        <Path
          d="M2 2 V18"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
        />
      )}

      {/* Shaft ━ (runs right up to the arrow head) */}
      <Path
        d="M2 10 H22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="butt"
      />

      {/* Arrow head › */}
      <Path
        d="M14 4 L22 10 L14 16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </Svg>
  );
};

export default RightSideArrow;
