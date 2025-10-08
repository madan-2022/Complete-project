import * as React from 'react';
import Svg, {G, Path, Defs, ClipPath} from 'react-native-svg';

function TrafficSignal(props) {
  return (
    <Svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G
        clipPath="url(#clip0_5629_10251)"
        stroke="#fff"
        strokeWidth={1.63636}
        strokeLinecap="round"
        strokeLinejoin="round">
        <Path d="M20.544 12.778V5.006a.818.818 0 00-.818-.819H8.27a.818.818 0 00-.818.819v18c0 .452.366.818.818.818h5.846" />
        <Path d="M14.001 12.366a2.455 2.455 0 100-4.909 2.455 2.455 0 000 4.91zM14.001 20.55a2.455 2.455 0 100-4.91 2.455 2.455 0 000 4.91zM20.547 8.273H23M5 8.273h2.455M5 16.457h2.455M25.215 16.457l-6.309 6.309M25.215 22.766l-6.309-6.309" />
      </G>
      <Defs>
        <ClipPath id="clip0_5629_10251">
          <Path
            fill="#fff"
            transform="translate(.906 .91)"
            d="M0 0H26.1818V26.1818H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default TrafficSignal;
