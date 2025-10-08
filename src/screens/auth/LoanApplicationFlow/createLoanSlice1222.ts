import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import createLoanService from './CreateLoanService';
 
interface Onboarding {
  national_id: string;
  mobile_number: string;
  date_of_birth: string;
  language: string;
}
interface PersonalInformation {
  national_id: string;
  full_name: string;
  age: number;
  marital_status: string;
  purpose_of_loan: string;
  home_type: string;
  political_exposed: string;
  no_of_dependenet_in_private_school: string;
  no_of_dependenet_in_public_school: string;
  work_status: boolean;
  employeement_sector: number;
  occupation: number;
  rank: number;
}
interface ExpenseDetails {
  total_expenses: number;
  food: number;
  education: number;
  healthcare_and_insurance: number;
  housing: number;
  transportation: number;
  communication: number;
  domestic_worker_wages: number;
  utilities: number;
  other_expenses: number;
}
 
export interface LoanResponse {
  channel: string;
  timestamp: string;
  onboarding: Onboarding;
  personal_information: PersonalInformation;
  expense_details: ExpenseDetails;
}
 
interface LoanState {
  loanData: LoanResponse | null;
  loading: boolean;
  error: string | null;
}
 
const initialState: LoanState = {
  loanData: null,
  loading: false,
  error: null,
};
 
export const fetchLoanData = createAsyncThunk<LoanResponse, string>(
  'loan/fetchLoanData',
  async (payload, thunkAPI) => {
    try {
      const response = await createLoanService.createWorkItem(payload);
      return response as any;
    } catch (error: any) {
      const message = error?.response?.data?.message || error.message || 'Unknown error';
      return thunkAPI.rejectWithValue(message);
    }
  }
);
 
const createLoan = createSlice({
  name: 'loan',
  initialState,
  reducers: {
    resetLoanData: () => initialState,
 
    setOnboardingDetails: (state, action: PayloadAction<Onboarding>) => {
      if (state.loanData) {
        state.loanData.onboarding = action.payload;
      }
    },
 
    setPersonalInformation: (state, action: PayloadAction<PersonalInformation>) => {
      if (state.loanData) {
        state.loanData.personal_information = action.payload;
      }
    },
 
    setExpenseDetails: (state, action: PayloadAction<ExpenseDetails>) => {
      if (state.loanData) {
        state.loanData.expense_details = action.payload;
      }
    },
  },
 
  extraReducers: builder => {
    builder
      .addCase(fetchLoanData.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLoanData.fulfilled, (state, action) => {
        state.loanData = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchLoanData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});
 
export const {
  resetLoanData,
  setOnboardingDetails,
  setPersonalInformation,
  setExpenseDetails,
} = createLoan.actions;
 
export default createLoan.reducer;