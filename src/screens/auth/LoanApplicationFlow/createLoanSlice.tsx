import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import createLoanService from './CreateLoanService';
 
interface Onboarding {
  national_id: string;
  mobile_number: string;
  date_of_birth: string;
  language: string;
 
  productCode: string;
  requestedLoanAmount: number;
  tenure: string;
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
  totalNoOfDependents: string;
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
 
type ReviewFinancialDecision = {
  requested_personal_finance_amount: number;
  profit_rate: number;
  total_contract_amount: number;
  finance_tenure: number;
  monthly_payment: number;
  apr: number;
  first_installment_date: string;
  administrative_fee_vat: number;
};
 
type FinanceEligibility = {
  tenure: number;
  maximum_eligibility_amount: number;
  maximum_eligibility_installment: number;
  requested_amount: number;
  profit_rate: number;
  total_contract_amount: number;
  monthly_payment: string;
  first_installment_date: string;
};
 
type CommodityDetails = {
  commodity_option: string;
  value_of_commodity: number;
};
 
type SummaryScreen = {
  requested_amount: number;
  profit_rate: number;
  total_repayable: number;
  administrative_fee_vat: number;
  finance_tenure: number;
  monthly_payment: number;
  first_installment_date: string;
};
 
export interface LoanResponse {
  channel: string;
  timestamp: string;
 
  onboarding: Onboarding;
  personal_information: PersonalInformation;
  expense_details: ExpenseDetails;
 
  review_financial_decision: ReviewFinancialDecision;
  financeEligibility: FinanceEligibility;
  commodityDetails: CommodityDetails;
  summaryScreen: SummaryScreen;
}
 
interface LoanState {
  loanData: LoanResponse | null;
  loading: boolean;
  error: string | null;
}
 
const loanApplicationDetails = {
  onboarding: {
    national_id: '',
    mobile_number: '',
    date_of_birth: '',
    language: '',
    productCode: '',
    requestedLoanAmount: 0.00,
    tenure: ''
  },
  personal_information: {
    national_id: '',
    full_name: '',
    age: 0,
    marital_status: '',
    purpose_of_loan: '',
    home_type: '',
    political_exposed: '',
    no_of_dependenet_in_private_school: '',
    no_of_dependenet_in_public_school: '',
    work_status: false,
    employeement_sector: 0,
    occupation: 0,
    rank: '',
    totalNoOfDependents: ''
  },
  expense_details: {
    total_expenses: 0,
    food: 0,
    education: 0,
    healthcare_and_insurance: 0,
    housing: 0,
    transportation: 0,
    communication: 0,
    domestic_worker_wages: 0,
    utilities: 0,
    other_expenses: 0,
  },
  review_financial_decision: {
    requested_personal_finance_amount: 0,
    profit_rate: 0,
    total_contract_amount: 0,
    finance_tenure: 0,
    monthly_payment: 0,
    apr: 0,
    first_installment_date: '',
    administrative_fee_vat: 0,
  },
  financeEligibility: {
    tenure: 0,
    maximum_eligibility_amount: 0,
    maximum_eligibility_installment: 0,
    requested_amount: 0,
    profit_rate: 0,
    total_contract_amount: 0,
    monthly_payment: '',
    first_installment_date: '',
  },
  commodityDetails: {
    commodity_option: '',
    value_of_commodity: 0,
  },
  summaryScreen: {
    requested_amount: 0,
    profit_rate: 0,
    total_repayable: 0,
    administrative_fee_vat: 0,
    finance_tenure: 0,
    monthly_payment: 0,
    first_installment_date: '',
  },
};
 
const initialState: any = {
  loanData: loanApplicationDetails,
  loading: false,
  error: null,
  applicationNo: '',
  no_of_dependenet: '',
  extraPersonalDetails: {
    work_status: '',
  },
  employmentDetails: {
    dateOfjoining: '',
    employeeNameEn: '',
    payMonth: '',
    netSalary: 0,
    fullName: '',
    fullWage: 0,
  },
};
 
export const fetchLoanData = createAsyncThunk<LoanResponse, string>(
  'loan/fetchLoanData',
  async (payload, thunkAPI) => {
    try {
      const response = await createLoanService.createWorkItem(payload);
      return response as any;
    } catch (error: any) {
      const message =
        error?.response?.data?.message || error.message || 'Unknown error';
      return thunkAPI.rejectWithValue(message);
    }
  },
);
 
const createLoanSlice = createSlice({
  name: 'loan',
  initialState,
  reducers: {
    resetLoanData: () => initialState,
 
    setOnboardingDetails: (state, action: PayloadAction<Onboarding>) => {
      state.loanData.onboarding = action.payload;
    },
 
    setApplicationDetails: (state, action: PayloadAction<string>) => {
      state.applicationNo = action.payload;
    },
 
    setExtraPersonalDetails: (state, action: PayloadAction<object>) => {
      state.extraPersonalDetails = action.payload;
    },
 
    setEmploymentDetails: (state, action: PayloadAction<object>) => {
      state.employmentDetails = action.payload;
    },
 
    // need to remove later
    setNoOfDepentant: (state, action: PayloadAction<string>) => {
      state.no_of_dependenet = action.payload;
    },
 
    setPersonalInformation: (
      state,
      action: PayloadAction<PersonalInformation>,
    ) => {
      state.loanData.personal_information = action.payload;
    },
 
    setExpenseDetails: (state, action: PayloadAction<ExpenseDetails>) => {
      state.loanData.expense_details = action.payload;
    },
 
    setReviewFinancialDecisionDetails: (
      state,
      action: PayloadAction<ReviewFinancialDecision>,
    ) => {
      state.loanData.review_financial_decision = action.payload;
    },
 
    setFinanceEligibilityDetails: (
      state,
      action: PayloadAction<FinanceEligibility>,
    ) => {
      state.loanData.financeEligibility = action.payload;
    },
 
    setCommodityDetailsDetails: (
      state,
      action: PayloadAction<CommodityDetails>,
    ) => {
      state.loanData.CommodityDetails = action.payload;
    },
 
    setSummaryScreenDetails: (state, action: PayloadAction<SummaryScreen>) => {
      state.loanData.SummaryScreen = action.payload;
    },
 
    setApplicatinData: (state, action: PayloadAction<LoanResponse>) => {
      state.loanData = action.payload;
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
  setApplicationDetails,
  setExpenseDetails,
  setNoOfDepentant,
  setExtraPersonalDetails,
  setSummaryScreenDetails,
  setCommodityDetailsDetails,
  setFinanceEligibilityDetails,
  setReviewFinancialDecisionDetails,
  setEmploymentDetails,
  setApplicatinData,
} = createLoanSlice.actions;
 
export default createLoanSlice.reducer;
 
 