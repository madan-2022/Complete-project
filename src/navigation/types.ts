// src/navigation/types.ts

export type RootStackParamList = {
  SplashScreen: undefined;
  VpnConnectionScreen: undefined;
  SelectLanguage: undefined;
  OnBoarding: undefined;
  SignUp: undefined;
  SignIn: undefined;
  // SetPassword: undefined;
  NafathVerifyScreen: undefined;
  Dashboard: undefined;
  createAccount: undefined;
  PasswordReset: undefined;
  // ResetPasswordOTPScreen: undefined;
  SetNewPassword: undefined;
  // OTPScreen: undefined;
  IVRCallOTP: undefined;
  MpinLogin: undefined;
  CustomResponseScreen: {
    ImageShow?: any;
    heading?: string;
    btnText?: string;
    title?: string;
    goTo?: any;
  };

  ChangeMobile?: { type?: string };

  OTPScreen: { from: 'biometric' | 'passcode'; maskedNo?: string };

  SetPassword?: { title?: string };

  ResetPasswordOTPScreen?: { title?: string; type?: string; maskedNo?: string, originForm?: string };

  TermsAndConditions?: { title?: string };
};
