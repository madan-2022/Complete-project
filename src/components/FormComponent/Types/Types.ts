export type INPUT_TYPES =
  | 'text'
  | 'numeric'
  | 'email'
  | 'password'
  | 'select'
  | 'phone'
  | 'date'
  | 'custom'
  | 'arabic'
  | 'autocomplete';

export type SELECT_OPTIONS = Array<{label: string; value: string | number}>;
