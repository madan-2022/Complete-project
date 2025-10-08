import React from 'react';
import {View} from 'react-native';
import Svg, {Polygon} from 'react-native-svg';
 
const PentagonColor = ({color = 'red', ...props}) => {
  return (
    <View>
      <Svg height="25" width="25" viewBox="0 0 90 80">
        <Polygon
          points="50,10 90,35 75,75 25,75 10,35"
          fill={color}
          stroke={color}
          strokeWidth="1"
        />
      </Svg>
    </View>
  );
};
 
export default PentagonColor;