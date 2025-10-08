import * as React from "react"
import Svg, { Circle } from "react-native-svg"
import { useSelector } from "react-redux";
import { RootState } from "../../redux/Store";

function AlertIcon(props:any) {
  const theme = useSelector((state: RootState) => state.theme.theme);

  return (
    <Svg
      width={5}
      height={5}
      viewBox="0 0 8 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Circle cx={4} cy={4} r={4} fill={theme.colors.headerTagColor} />
    </Svg>
  )
}

export default AlertIcon
