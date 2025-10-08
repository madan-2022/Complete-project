import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { styles }  from './css/PinInputPadCss';

interface Props {
  totalDigits?: number;
  instructionText?: string;
  correctPin?: string;
  onSuccess?: () => void;
  onFailure?: (attempts: number) => void;
  onBiometricPress: () => void;
  onCantSignInPress?: () => void;
}

const PinInputPad: React.FC<Props> = ({
  totalDigits = 6,
  instructionText = 'Enter your PIN',
  correctPin = '123456',
  onSuccess,
  onFailure,
  onBiometricPress,
  onCantSignInPress,
}) => {
  const [pin, setPin] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);

  const handleNumberPress = (number: string) => {
    if (pin.length < totalDigits) {
      setPin(prev => prev + number);
    }
  };

  const handleDeletePress = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handlePinComplete = (enteredPin: string) => {
    if (enteredPin === correctPin) {
      onSuccess?.();
      setPin('');
      setFailedAttempts(0);
    } else {
      const attempts = failedAttempts + 1;
      setFailedAttempts(attempts);
      setPin('');
      onFailure?.(attempts);
      if (attempts >= 3) {
        Alert.alert('Too many failed attempts. Redirecting...');
      }
    }
  };

  useEffect(() => {
    if (pin.length === totalDigits) {
      handlePinComplete(pin);
    }
  }, [pin]);

  // Password Dots
  const renderPasswordDots = () => (
    <View style={styles.passwordDotsContainer}>
      {Array.from({ length: totalDigits }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.passwordDot,
            index < pin.length ? styles.passwordDotFilled : styles.passwordDotEmpty,
          ]}
        />
      ))}
    </View>
  );

  // Numpad layout
  const numbers: (string | 'delete' | 'biometric')[][] = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['delete', '0', 'biometric'],
  ];

  // Render a single button on numpad
  const renderButton = (value: string | 'delete' | 'biometric', rowIdx: number, colIdx: number) => {
    if (value === 'delete') {
      return (
        <TouchableOpacity
          key={`${rowIdx}-${colIdx}`}
          style={styles.numpadButton}
          onPress={handleDeletePress}
          activeOpacity={0.7}
        >
          <Text style={styles.numpadSpecialText}>⌫</Text>
        </TouchableOpacity>
      );
    }
    if (value === 'biometric') {
      return (
        <TouchableOpacity
          key={`${rowIdx}-${colIdx}`}
          style={styles.numpadButton}
          onPress={onBiometricPress}
          activeOpacity={0.7}
        >
          <Image
            source={{
              uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/Q5oQRVDzT5/wwudwzfz_expires_30_days.png',
            }}
            resizeMode="stretch"
            style={styles.image5}
          />
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        key={`${rowIdx}-${colIdx}`}
        style={styles.numpadButton}
        onPress={() => handleNumberPress(value)}
        activeOpacity={0.7}
      >
        <Text style={styles.numpadButtonText}>{value}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.pinInputSection}>
      <Text style={styles.instructionText}>{instructionText}</Text>

      {renderPasswordDots()}

      <View style={styles.numpadContainer}>
        {numbers.map((row, rowIdx) => (
          <View key={rowIdx} style={styles.numpadRow}>
            {row.map((val, colIdx) => renderButton(val, rowIdx, colIdx))}
          </View>
        ))}
      </View>

      {onCantSignInPress && (
        <TouchableOpacity onPress={onCantSignInPress} style={styles.cantSignInButton}>
          <Text style={styles.cantSignInText}>Can't sign in?</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default PinInputPad;
