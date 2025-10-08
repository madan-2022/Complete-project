import request from '../../../utils/request';

const forgetPassword = (payload: any) => request.post('/user/reset-password', payload);

const initNationId = (payload: any) => request.post('/custom-users/forgot-password', payload);

export default {
    forgetPassword,
    initNationId
};
