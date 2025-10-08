// components/SmallIcon.tsx
import React from 'react';
import { Image} from 'react-native';
import styles from './css/SmallIconCss';

interface SmallIconProps {
  uri: string;
}

const SmallIcon: React.FC<SmallIconProps> = ({ uri}) => {
  return (
    <Image
      source={{ uri }}
      resizeMode="contain"
      style={styles.iconSmall}
    />
  );
};

export default SmallIcon;
