import React, {useEffect, useRef} from 'react';
import {Text, Animated, View} from 'react-native';
import Spacing from '../../Spacing';
import {ColorConstants} from '../../../constants/ColorConstants';
import {DimensionConstants} from '../../../constants/DimensionConstants';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

function InputLabel(props: {
  label?: string;
  focus: boolean;
  labelColor: string;
  isMandatoryField?: boolean;
  disabled?: boolean;
  filldDisabled?: boolean;
}) {
  const {label, focus, isMandatoryField, disabled, filldDisabled} = props;
  const opacity = useRef(new Animated.Value(focus ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [focus, opacity]);
  const theme = useSelector((state: RootState) => state.theme.theme);

  return (
    <View style={{zIndex: 1}}>
      {label && (
        <Animated.View style={{opacity}}>
          <Text
            style={{
              marginHorizontal: 20,
              fontWeight: '700',
              fontSize: DimensionConstants.fourteen,
              backgroundColor: theme.colors.onBoardingBackground,
              paddingHorizontal: 5,
              position: 'absolute',
              color: disabled
                ? filldDisabled
                  ? theme.colors.titleTextColor
                  : '#DEDEDEDE'
                : theme.colors.titleTextColor,
              // color: theme.colors.titleTextColor,
              fontFamily: 'Karbon',
            }}>
            {label}
            {isMandatoryField && <Text style={{color: 'red'}}> *</Text>}
          </Text>

          <Spacing height={8} />
        </Animated.View>
      )}
    </View>
  );
}

export default InputLabel;
