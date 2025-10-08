import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

interface RegistrationState {
  createAccount: {
    mobileNumber: string;
    nationalId: string;
    startData: string;
    TransactionID: string;
    Random: string;
    deviceId: string;
  };
  nafthFlow: {
    transactionId: string;
    nationalId: string;
  };
  passwordFlow: {
    password: string;
  };
  otp?: string
}

const initialState: RegistrationState = {
  createAccount: {
    mobileNumber: '',
    nationalId: '',
    startData: '',
    TransactionID: '',
    Random: '',
    deviceId: ''
  },
  nafthFlow: {
    transactionId: '',
    nationalId: '',
  },
  otp: ''
};

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    resetRegisterData: state => {
      return initialState;
    },
    setCreataRegistration: (state, action: PayloadAction<any>) => {
      state.createAccount = action.payload;
    },
    setNafathFlow: (state, action: PayloadAction<any>) => {
      state.nafthFlow = action.payload;
    },
    setVerifiedOtp: (state, action: PayloadAction<any>) => {
      state.otp = action.payload;
    }
  },
});

export const { setCreataRegistration, setNafathFlow, setVerifiedOtp } =
  registrationSlice.actions;
export default registrationSlice.reducer;
