import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function UploadFileIcon({color = '#3F1956', ...props}: any) {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      color={color}
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M21 14.25v5.25a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 19.5v-5.25a.75.75 0 111.5 0v5.25h15v-5.25a.75.75 0 111.5 0zM8.78 8.032l2.47-2.47v8.69a.75.75 0 101.5 0V5.56l2.47 2.47a.75.75 0 101.06-1.061l-3.75-3.75a.749.749 0 00-1.06 0L7.72 6.97a.75.75 0 001.06 1.061z"
        fill={color}
      />
    </Svg>
  );
}

export default UploadFileIcon;
