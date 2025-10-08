import request from '../../../utils/request';

interface UserLoginPayload {
  nationalId: string;
  deviceId: string;
}

interface OtpVerificationPayload {
  otp: string;
}

interface DeviceReregisterPayload {
  deviceId: string;
  nationalId: string;
  userConfirmed: string;
}

const userSignIn = (payload: any) =>
  request.post('/custom-users/login', payload);

const otpIVRVerification = (payload: OtpVerificationPayload) =>
  request.post('/otp/verify', payload);

const deviceReregister = (payload: DeviceReregisterPayload) =>
  request.post('/device-registration/reRegisterDevice', payload);

export default {
  userSignIn,
  otpIVRVerification,
  deviceReregister,
};
