import request from "../../../../utils/request";

const calculateEMI = (payload: any) =>
  request.post('api/calculate-emi', payload);

export default {
  calculateEMI,
};


