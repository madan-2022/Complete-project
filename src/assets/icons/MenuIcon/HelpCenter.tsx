import * as React from "react"
import Svg, { Path } from "react-native-svg"
interface HelpCenterProps{
  color : string
}
function HelpCenter({color = '#3F1956',...props} : HelpCenterProps) {
  return (
    <Svg
      width={21}
      height={21}
      viewBox="0 0 21 21"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <Path
        d="M11.484 14.766a.985.985 0 11-1.97 0 .985.985 0 011.97 0zm-.984-8.86c-1.81 0-3.281 1.325-3.281 2.953v.329a.656.656 0 101.312 0v-.329c0-.902.884-1.64 1.969-1.64s1.969.738 1.969 1.64c0 .903-.884 1.641-1.969 1.641a.656.656 0 00-.656.656v.656a.656.656 0 101.312 0v-.059c1.496-.274 2.625-1.468 2.625-2.894 0-1.628-1.471-2.953-3.281-2.953zm8.531 4.594A8.531 8.531 0 1110.5 1.969a8.54 8.54 0 018.531 8.531zm-1.312 0a7.219 7.219 0 10-7.219 7.219 7.227 7.227 0 007.219-7.219z"
        fill={color}
      />
    </Svg>
  )
}

export default HelpCenter
