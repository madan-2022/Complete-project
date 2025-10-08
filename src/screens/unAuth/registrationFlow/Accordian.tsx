import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  StyleProp,
  LayoutAnimation,
  UIManager,
  Platform,
} from 'react-native';
import UpwardArrow from '../../../assets/icons/UpwardArrow';
import DownArrowIcon from '../../../assets/icons/DownArrowIcon';


if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AccordionProps {
  title: string;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, children }) => {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.header} onPress={toggle}>
        <Text style={styles.headerText}>{title}</Text>
        {expanded ? (
          <UpwardArrow width={16} height={16} />
        ) : (
          <DownArrowIcon width={16} height={16} />
        )}
      </TouchableOpacity>
      {expanded && (
        <View style={styles.content}>
          <Text style={styles.contentText}>{children}</Text>
        </View>
      )}
    </View>
  );
};

export default Accordion;

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
    borderBottomWidth: 1,
    borderColor: '#E0E0E0',
    //width:320,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  headerText: {
    fontFamily: 'Barlow',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 20,
    color: '#000',
    flex: 1,
    paddingRight: 8,
  },
  content: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  contentText: {
    fontFamily: 'Barlow',
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
});
