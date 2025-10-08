import React, { Fragment } from 'react';
import { useCallback } from 'react';
import { Control } from 'react-hook-form';
import FormInput, { FormInputProps } from '../FormInput/FormInput';
import { View } from 'react-native';
import Spacing from '../../Spacing';

type FormBuilderProps = {
  formConfigArray: Array<FormInputProps | Array<FormInputProps>>;
  control: Control<any>;
  setFocus?: (name: any) => void;
  disabled?: boolean; // Add a global disabled prop for the entire form if needed
  isMandatoryField?: boolean;
  valid?: boolean;
};

function FormBuilder(props: FormBuilderProps) {
  const {
    formConfigArray,
    control,
    setFocus,
    disabled = false,
    isMandatoryField = false,
    valid
  } = props; // Default disabled to false

  const onNextInput = useCallback(
    (index: number, configArray: any) => {
      if (configArray[index + 1]) {
        if (
          setFocus &&
          configArray[index + 1].type !== 'custom' &&
          configArray[index + 1].type !== 'select' &&
          configArray[index + 1].type !== 'autocomplete' &&
          configArray[index + 1].type !== 'date'
        ) {
          if (setFocus) {
            setFocus(configArray[index + 1].name);
          }
        }
      }
    },
    [setFocus],
  );

  return (
    <Fragment>
      {formConfigArray.map((item, index) =>
        Array.isArray(item) ? (
          <Fragment key={index}>
            <View style={{ flexDirection: 'row' }}>
              {item.map((innerItem, innerIndex) => (
                <Fragment key={innerItem.name}>
                  <View style={{ flex: 1 }}>
                    <FormInput
                      {...innerItem}
                      control={control}
                      disabled={(disabled || innerItem.disabled) ?? false} // Default disabled to false
                      textInputProps={{
                        ...innerItem.textInputProps,
                        onSubmitEditing:
                          innerItem.textInputProps?.onSubmitEditing ??
                          (() => {
                            onNextInput(
                              innerIndex === item.length - 1
                                ? index
                                : innerIndex,
                              innerIndex === item.length - 1
                                ? formConfigArray
                                : item,
                            );
                          }),
                        returnKeyType:
                          index !== formConfigArray.length - 1
                            ? 'next'
                            : 'done',
                      }}
                    />
                  </View>
                  {innerIndex !== item.length - 1 && <Spacing width={15} />}
                </Fragment>
              ))}
            </View>
            {index !== formConfigArray.length - 1 && <Spacing height={15} />}
          </Fragment>
        ) : (
          <Fragment key={item.name}>
            <FormInput
              {...item}
              control={control}
              disabled={(disabled || item.disabled) ?? false} // Default disabled to false
              textInputProps={{
                ...item.textInputProps,
                onSubmitEditing:
                  item.textInputProps?.onSubmitEditing ??
                  (() => {
                    onNextInput(
                      Array.isArray(formConfigArray[index + 1]) ? -1 : index,
                      Array.isArray(formConfigArray[index + 1])
                        ? formConfigArray[index + 1]
                        : formConfigArray,
                    );
                  }),
                returnKeyType:
                  index !== formConfigArray.length - 1 ? 'next' : 'done',
              }}
            />
            {index !== formConfigArray.length - 1 && <Spacing height={15} />}
          </Fragment>
        ),
      )}
    </Fragment>
  );
}

export default FormBuilder;
