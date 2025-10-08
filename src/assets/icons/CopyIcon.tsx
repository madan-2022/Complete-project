import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function CopyIcon({color = '#fff', ...props}: any) {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M14.375 5H3.125a.625.625 0 00-.625.625v11.25a.625.625 0 00.625.625h11.25a.624.624 0 00.625-.625V5.625A.625.625 0 0014.375 5zm-.625 11.25h-10v-10h10v10zM17.5 3.125v11.25a.624.624 0 11-1.25 0V3.75H5.625a.625.625 0 010-1.25h11.25a.625.625 0 01.625.625z"
        fill={color}
      />
    </Svg>
  );
}

export default CopyIcon;
