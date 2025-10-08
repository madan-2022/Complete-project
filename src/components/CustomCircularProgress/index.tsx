import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Animated, Easing} from 'react-native';
import Svg, {Circle, G} from 'react-native-svg';
import {DimensionConstants} from '../../constants/DimensionConstants';
import {ColorConstants} from '../../constants/ColorConstants';
interface CircularProgressProps {
  percentage: number;
  radius?: number;
  strokeWidth?: number;
  duration?: number;
  color?: string;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: number; // Added optional fontSize prop
}
const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  radius = DimensionConstants.sixty,
  strokeWidth = DimensionConstants.ten,
  duration = DimensionConstants.oneThusand,
  color = ColorConstants.lightGray,
  backgroundColor = ColorConstants.lightGray,
  textColor = ColorConstants.black,
  fontSize = DimensionConstants.fifteen, // Default fontSize value
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const circleRef = useRef<Circle>(null);

  const circumference = 2 * Math.PI * radius;
  const halfCircle = radius + strokeWidth;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: percentage,
      duration,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
    animatedValue.addListener(v => {
      const strokeDashoffset = circumference - (circumference * v.value) / 100;
      if (circleRef.current) {
        circleRef.current.setNativeProps({
          strokeDashoffset,
        });
      }
    });
    return () => {
      animatedValue.removeAllListeners();
    };
  }, [percentage]);
  return (
    <View style={{width: radius * 2, height: radius * 2}}>
      <Svg
        width={radius * 2}
        height={radius * 2}
        viewBox={`0 0 ${halfCircle * 2} ${halfCircle * 2}`}>
        <G rotation="-90" origin={`${halfCircle}, ${halfCircle}`}>
          <Circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            fill="none"
          />
          <Circle
            ref={circleRef}
            cx="50%"
            cy="50%"
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
          />
        </G>
      </Svg>
      <View style={[StyleSheet.absoluteFillObject, styles.center]}>
        <Text style={[styles.text, {color: textColor, fontSize: 13}]}>
          {`${Math.round(percentage)}%`}
        </Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: 'bold',
  },
});

export default CircularProgress;
