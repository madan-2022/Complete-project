import { createSlice, PayloadAction } from '@reduxjs/toolkit';
interface MDMDataPayloadState {
  getObligation: object;
  getInsuranceDiscounts: object;
  getInsuranceProviders: object;
  getInsuranceAggregators: object;
  getPolicyFeatureTypes: object;
  getMartialStatus: object;
  getOccupationHighRisk: object;
  getLevelOfEducation: object;
  getLicenseType: object;
  getEmploymentStatus: object;
  getEmploymentType: object;
  getOccupation: object;
  getCity: object;
  getPurposeOfPurchase: object;
  getUseType: object;
  getResidenceType: object;
  getGender: object;
  brandDetails: object;
  landingpagedetails: object;
  getRequestType: object;
  getPaymentMode: object;
  getRelationType: object;
  getBranch: object;
  getDistrict: object;
  years: object;
  getcolors: object;
  vehicleType: object;
  filterbrands: object;
}
interface AddressTypeObject {
  city: string;
  streetAddress: string;
  zipCode: string;
  district: string;
}
export interface UserDataState {
  emailId: string;
  nationalId: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  profilePic?: string;
  lastLogin?: string;
  communicationNumber: string;
  secondaryPhoneNumber?: string;
  communicationAddress?: AddressTypeObject;
  shippingAddress?: AddressTypeObject;
}
interface MDMPayloadState {
  mdmData: MDMDataPayloadState;
  userData: UserDataState | undefined;
}
const initialState: MDMPayloadState = {
  mdmData: {
    getObligation: {},
    getInsuranceDiscounts: {},
    getInsuranceProviders: {},
    getInsuranceAggregators: {},
    getPolicyFeatureTypes: {},
    getMartialStatus: {},
    getOccupationHighRisk: {},
    getLevelOfEducation: {},
    getLicenseType: {},
    getEmploymentStatus: {},
    getEmploymentType: {},
    getOccupation: {},
    getCity: {},
    getPurposeOfPurchase: {},
    getUseType: {},
    getResidenceType: {},
    getGender: {},
    brandDetails: {},
    landingpagedetails: {},
    getRequestType: {},
    getPaymentMode: {},
    getRelationType: {},
    getBranch: {},
    getDistrict: {},
    getcolors: {},
    vehicleType: {},
    years: {},
    filterbrands: {},
  },
  userData: undefined,
};

const mdmSlice = createSlice({
  name: 'mdmStore',
  initialState,
  reducers: {
    setMDMData: (
      state,
      action: PayloadAction<{ key: string; data: unknown }>,
    ) => {
      // @ts-ignore
      state.mdmData[action.payload.key] = action.payload.data;
    },
    setUserData: (state, action: PayloadAction<UserDataState>) => {
      state.userData = action.payload;
    },
  },
});

export const { setMDMData, setUserData } = mdmSlice.actions;

export default mdmSlice.reducer;
