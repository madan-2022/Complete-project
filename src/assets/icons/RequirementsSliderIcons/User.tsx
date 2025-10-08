import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

function User(props) {
  return (
    <Svg
      width={27}
      height={27}
      viewBox="0 0 27 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M23.614 21.682c-1.557-2.693-3.957-4.624-6.758-5.539a7.363 7.363 0 10-7.533 0c-2.801.914-5.201 2.845-6.759 5.539a.819.819 0 101.416.818c1.927-3.33 5.333-5.318 9.11-5.318 3.776 0 7.181 1.988 9.108 5.318a.819.819 0 101.416-.818zM7.362 9.819a5.727 5.727 0 115.727 5.727 5.733 5.733 0 01-5.727-5.727z"
        fill="#fff"
      />
    </Svg>
  );
}

export default User;
