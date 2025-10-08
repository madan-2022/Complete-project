import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import SearchIcon from '../../../../../assets/icons/SearchIcon';


interface SearchBoxProps extends TextInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({
  placeholder = 'Search',
  value,
  onChangeText,
  ...rest
}) => {
  return (
    <View style={styles.container}>
      <SearchIcon width={18} height={18} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChangeText}
        {...rest}
      />
    </View>
  );
};

export default SearchBox;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    alignItems: 'center',
    height: 50,
    width:330,
    borderWidth: 1,
    borderColor: '#DDD',
    marginBottom: 16,
  },
  input: {
    fontFamily: 'Barlow',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 8,
    flex: 1,
    color: '#000',
  },
});
