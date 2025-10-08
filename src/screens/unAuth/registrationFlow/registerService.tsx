import request from '../../../utils/request';

const createUser = (payload: any) => request.post('/api/createNewUser', payload);

const nafathCall = (payload: any) => request.post('/update', payload);

const verifyOTP = (payload: any) => request.post('/otp/verify', payload);

const updateMobile  = (payload: any) => request.post('/user/update-mobile', payload);

const registerPassword  = (payload: any) => request.post('/custom-users/setPassword', payload);

const setResumeJourney  = (payload: any) => request.post('/api/session/touchpoint', payload);

const getResumeJourney  = (payload: any) => request.get(`/api/session/restore/${payload.nationalId}/${payload.deviceId}`);

const verifyPMIN = (payload: any) => request.post('/api/verify-mpin', payload);
  
const setBioMetric = (payload: any) => request.post('/api/enableBiometric', payload);
 
const setMpin = (payload: any) => request.post('/api/set-mpin', payload);

const generateOtp = (payload: any) => request.post('/otp/generate', payload);

const verifyTahakuf = (payload: any) => request.post('/api/verifyTahakuf', payload);

const getPreferences= (nationalId: any) => request.get(`/preferences?nationalId=${nationalId}`)

const SignIngenerateOtp = (payload: any) => request.post('custom-users/forgot-password', payload);

const getSplashGif = () => request.get('/api/splash-screen');

const cif = (payload:any) => request.get('/api/los/customer-create', payload);

const nafathUpdateStatus = (payload:any) => request.put('/nafath/updateStatus', payload);

export default {
  createUser,
  nafathCall,
  verifyOTP,
  registerPassword,
  updateMobile,
  verifyPMIN,
  setBioMetric,
  setMpin,
  generateOtp,
  verifyTahakuf,
  getPreferences,
  SignIngenerateOtp,
  getSplashGif,
  cif,
  nafathUpdateStatus,

  getResumeJourney,
  setResumeJourney
};
