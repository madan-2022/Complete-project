// ProfileIcon.tsx
import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

export interface ProfileIconProps {
  /** Icon width (default 24) */
  width?: number;
  /** Icon height (default 24) */
  height?: number;
  /** Color applied to the strokes (default '#333333') */
  color?: string;
}

const ProfileIcon: React.FC<ProfileIconProps> = ({
  width = 24,
  height = 24,
  color = '#333333',
}) => (
  <Svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Head */}
    <Circle cx="12" cy="7.5" r="3.5" />

    {/* Neck/shoulder line (slightly curved, matches Figma look) */}
    <Path d="M5 19c0-3.5 3.5-5 7-5s7 1.5 7 5" />
  </Svg>
);

export default ProfileIcon;
