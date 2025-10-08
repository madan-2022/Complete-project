import React, { Fragment } from 'react';
import { Control, RegisterOptions, useController } from 'react-hook-form';
import { TextInputProps, View } from 'react-native';
import { ReactNativeModalDateTimePickerProps } from 'react-native-modal-datetime-picker';
import { INPUT_TYPES, SELECT_OPTIONS } from '../Types/Types';
import InputText from '../InputText/InputText';
import InputSelect from '../InputSelect/InputSelect';
import { ImageConstants } from '../../../constants/ImageConstants';
import InputAutocomplete from '../InputAutocomplete/InputAutocomplete';
import InputDate from '../InputDate/InputDate';
import NumericText from '../NumericText/NumericText';
import ArabicText from '../ArabicText/ArabicText';
export type FormInputProps = {
  name: string;
  callingCodeName?: string;
  onCallingCodeChanged?: () => void;
  label?: string;
  rules?: Omit<RegisterOptions, 'valueAsNumber' | 'valueAsDate' | 'setValueAs'>;
  shouldUnregister?: boolean;
  defaultValue?: unknown;
  control?: Control<any>;
  setFocus?: (name: any) => void;
  type: INPUT_TYPES;
  textInputProps?: TextInputProps;
  left?: any;
  right?: any;
  secureTextEntry?: boolean;
  options?: SELECT_OPTIONS;
  JSX?: (_props: Omit<FormInputProps, 'JSX'>) => any;
  datePickerProps?: Omit<
    ReactNativeModalDateTimePickerProps,
    'onConfirm' | 'onCancel'
  >;
  disabled?: boolean; // Added disabled prop
  isMandatoryField?: true; // if field is Mandatory (*)
  maxLength?: number;
  filldDisabled?: boolean;
  lang?: string;
  valid?: boolean;
  maximumDate?: boolean;
  modallabel?: string;
  isErrorEnable?: boolean;
};

function FormInput(props: FormInputProps) {
  const {
    name,
    callingCodeName,
    modallabel,
    onCallingCodeChanged,
    label,
    rules,
    shouldUnregister,
    defaultValue,
    control,
    type,
    secureTextEntry,
    textInputProps,
    left,
    right,
    options,
    JSX,
    datePickerProps,
    disabled, // Destructure the disabled prop
    isMandatoryField,
    maxLength,
    filldDisabled,
    valid,
    maximumDate,
    isErrorEnable= false
  } = props;

  const { field, formState } = useController({
    name,
    rules,
    shouldUnregister,
    defaultValue,
    control,
  });

  switch (type) {
    case 'text': {
      return (
        <InputText
          label={label}
          field={field}
          isMandatoryField={isMandatoryField}
          formState={formState}
          textInputProps={{ ...textInputProps, editable: !disabled }} // Disable text input if disabled
          left={left}
          right={right}
          disabled={disabled}
          filldDisabled={filldDisabled}
        />
      );
    }
    case 'arabic': {
      return (
        <ArabicText
          label={label}
          field={field}
          isMandatoryField={isMandatoryField}
          formState={formState}
          textInputProps={{ ...textInputProps, editable: !disabled }} // Disable text input if disabled
          left={left}
          right={right}
          disabled={disabled}
          filldDisabled={filldDisabled}
        />
      );
    }
    case 'numeric': {
      return (
        <NumericText
          label={label}
          field={field}
          isMandatoryField={isMandatoryField}
          formState={formState}
          textInputProps={{ ...textInputProps, editable: !disabled }} // Disable text input if disabled
          left={left}
          right={right}
          disabled={disabled}
        />
      );
    }
    case 'phone': {
      return (
        <InputText
          label={label}
          field={field}
          isMandatoryField={isMandatoryField}
          formState={formState}
          textInputProps={{
            keyboardType: 'number-pad',
            editable: !disabled, // Disable if necessary
            ...textInputProps,
          }}
          left={left}
          right={right}
          maxLength={maxLength}
          disabled={disabled}
          valid={valid}
        />
      );
    }
    case 'email': {
      return (
        <InputText
          label={label}
          field={field}
          formState={formState}
          isMandatoryField={isMandatoryField}
          textInputProps={{
            keyboardType: 'email-address',
            autoCapitalize: 'none',
            editable: !disabled, // Disable if necessary
            ...textInputProps,
          }}
          left={left}
          right={right}
        />
      );
    }
    case 'password': {
      return (
        <InputText
          label={label}
          field={field}
          formState={formState}
          isMandatoryField={isMandatoryField}
          textInputProps={{
            secureTextEntry: secureTextEntry,
            editable: !disabled, // Disable if necessary
            ...textInputProps,
          }}
          left={left}
          right={right}
          maxLength={maxLength}
        />
      );
    }
    case 'select': {
      return (
        <InputSelect
          label={label}
          field={field}
          formState={formState}
          isMandatoryField={isMandatoryField}
          textInputProps={textInputProps}
          left={left}
          right={right}
          modallabel={modallabel}
          options={options}
          isErrorEnable={isErrorEnable}
          disabled={disabled} // Pass disabled prop to select input
        />
      );
    }
    case 'autocomplete': {
      return (
        <InputAutocomplete
          label={label}
          field={field}
          formState={formState}
          isMandatoryField={isMandatoryField}
          textInputProps={textInputProps}
          left={left}
          right={right}
          options={options}
        />
      );
    }
    case 'date': {
      return (
        <InputDate
          label={label}
          field={field}
          formState={formState}
          textInputProps={textInputProps}
          left={left}
          right={right}
          datePickerProps={{
            ...datePickerProps,
            minimumDate: props.maximumDate ? new Date() : null,
          }}
          disabled={disabled}
          // Pass disabled prop to date input
        />
      );
    }
    case 'custom': {
      return JSX && JSX({ ...props, disabled }); // Pass disabled to custom JSX if necessary
    }
    default:
      return null;
  }
}

export default FormInput;
