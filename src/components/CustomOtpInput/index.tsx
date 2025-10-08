import React, { useState, useRef, forwardRef, useImperativeHandle } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';

interface CustomOtpInputProps {
  inputCount: number;
  containerStyle?: StyleProp<ViewStyle>;
  textInputStyle?: StyleProp<TextStyle>;
  onChangeText?: (text: string) => void;
  onCellChange?: (text: string, index: number) => void;
  onComplete?: (text: string) => void;
  autoFocus?: boolean;
}

export interface CustomOtpInputHandles {
  clear: () => void;
  setValue: (value: string) => void;
}

const CustomOtpInput = forwardRef<CustomOtpInputHandles, CustomOtpInputProps>(
  (
    {
      inputCount,
      containerStyle,
      textInputStyle,
      onChangeText,
      onCellChange,
      onComplete,
      autoFocus = false,
    },
    ref,
  ) => {
    const [values, setValues] = useState<string[]>(Array(inputCount).fill(''));
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    const textInputRefs = useRef<Array<TextInput | null>>(
      Array(inputCount).fill(null),
    );

    useImperativeHandle(ref, () => ({
      clear: () => {
        setValues(Array(inputCount).fill(''));
        textInputRefs.current.forEach(input => input?.clear());
        textInputRefs.current[0]?.focus();
      },
      setValue: (value: string) => {
        const valueArray = value.split('').slice(0, inputCount);
        setValues(valueArray);
        valueArray.forEach((val, index) => {
          if (textInputRefs.current[index]) {
            textInputRefs.current[index]?.setNativeProps({ text: val });
          }
        });
      },
    }));

    const handleKeyPress = (e: any, index: number) => {
      if (e.nativeEvent.key === 'Backspace' && !values[index] && index > 0) {
        textInputRefs.current[index - 1]?.focus();
        handleChangeText('', index - 1);
      }
    };

    const handleChangeText = (text: string, index: number) => {
      if (/[^0-9]/.test(text)) return;

      const newValues = [...values];
      newValues[index] = text;
      setValues(newValues);
      onChangeText?.(newValues.join(''));
      onCellChange?.(text, index);

      if (text && index < inputCount - 1) {
        textInputRefs.current[index + 1]?.focus();
      }

      if (newValues.every(val => val.length > 0)) {
        onComplete?.(newValues.join(''));
      }
    };

    const handleFocus = (index: number) => {
      setFocusedIndex(index);
    };

    const handleBlur = () => {
      setFocusedIndex(null);
    };

    const styles = StyleSheet.create({
      container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      } as ViewStyle,
      textInput: {
        width: inputCount === 6 ? 40 : 50,
        height: inputCount === 6 ? 40 : 50,
        borderRadius: 16,
        textAlign: 'center',
        fontSize: inputCount === 6 ? 18 : 24,
      } as TextStyle,
    });

    const tintColor = '#cccccc';
    const offTintColor = '#eeeeee';
    const cursorColor = '#000000';
    const placeholderTextColor = '#aaaaaa';

    return (
      <View style={[styles.container, containerStyle]}>
        {Array.from({ length: inputCount }).map((_, index) => (
          <TextInput
            key={index}
            ref={ref => (textInputRefs.current[index] = ref)}
            style={[
              styles.textInput,
              textInputStyle,
              {
                marginHorizontal: inputCount === 4 ? 10 : 5,
                backgroundColor: values[index]
                  ? '#f0f0f0'
                  : focusedIndex === index
                    ? tintColor
                    : offTintColor,
                color: cursorColor,
                borderBottomColor: 'transparent',
              },
            ]}
            keyboardType="numeric"
            maxLength={1}
            value={values[index]}
            onChangeText={text => handleChangeText(text, index)}
            onKeyPress={e => handleKeyPress(e, index)}
            onFocus={() => handleFocus(index)}
            onBlur={handleBlur}
            placeholderTextColor={placeholderTextColor}
            selectionColor={cursorColor}
            autoFocus={autoFocus && index === 0}
          />
        ))}
      </View>
    );
  },
);

export default CustomOtpInput;
