import * as React from 'react';
import Svg, {Path} from 'react-native-svg';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux/Store';

function AuthenticatorIcon(props: any) {
  const theme = useSelector((state: RootState) => state.theme.theme);

  const color = theme.colors.primaryColor; // Default color if not provided

  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16 10.332h-4.667c-2.945 0-5.398 2.41-4.884 5.31 1.467 8.265 6.207 12.69 9.55 12.69m0-18h4.667c2.946 0 5.399 2.41 4.884 5.31-1.466 8.265-6.207 12.69-9.55 12.69"
        stroke={color} // Apply color for stroke
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.334 9.335a4.667 4.667 0 119.226 1h2.033a6.667 6.667 0 10-13.184 0h2.032a4.689 4.689 0 01-.107-1zm-.061 16.49a4.835 4.835 0 019.328-.477l1.497-1.602A6.833 6.833 0 0016 20.001a6.833 6.833 0 00-6.086 3.723l1.002 1.61.356.492z"
        fill={color} // Apply color for fill
      />
      <Path
        d="M16 17.999a2.333 2.333 0 100-4.667 2.333 2.333 0 000 4.667z"
        stroke={color} // Apply color for stroke
        strokeWidth={2}
      />
    </Svg>
  );
}

export default AuthenticatorIcon;
