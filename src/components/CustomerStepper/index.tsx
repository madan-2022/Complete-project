import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { DimensionConstants } from '../../constants/DimensionConstants';

const Stepper = ({ currentStep = 2, totalSteps = 6 }) => {
  return (
    <View style={styles.container}>
      {[...Array(totalSteps)].map((_, index) => {
        const stepIndex = index + 1;

        if (stepIndex === currentStep) {
          return (
            <LinearGradient
              key={index}
              colors={['#F8B237', '#D71F34']}
              style={styles.step}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          );
        }

        return (
          <View
            key={index}
            style={[
              styles.step,
              stepIndex < currentStep
                ? styles.completedStep
                : styles.defaultStep,
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: DimensionConstants.ten,
    justifyContent: 'space-between',
    paddingHorizontal: DimensionConstants.ten,
  },
  step: {
    flex: 1,
    height: DimensionConstants.six,
    borderRadius: DimensionConstants.five,
    marginHorizontal: DimensionConstants.two,
  },
  completedStep: {
    backgroundColor: '#F1A100',
  },
  defaultStep: {
    backgroundColor: '#eee',
  },
});

export default Stepper;
