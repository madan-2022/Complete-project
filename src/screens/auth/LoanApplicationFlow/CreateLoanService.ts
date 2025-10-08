import request from '../../../utils/request';

const chechDupeData = (payload: any) =>
  request.post('api/los/dedupeCheck', payload);

const uploadDocumnent = (payload: any) =>
  request.post('api/uploadDocument', payload);

const createWorkItem = (payload: any) => request.post('api/create-wi', payload);

const fetchWorkItem = (payload: any) => request.post('api/fetch-wi', payload);

const updateWorkItem = (payload: any) => request.post('api/update-wi', payload);

const fetchWorkItemStatus = (payload: any) =>
  request.post('api/fetch-status', payload);

const loanApplicationDetails = (payload: any) =>
  request.post('api/update-wi', payload);


export default {
  createWorkItem,
  chechDupeData,
  uploadDocumnent,
  fetchWorkItem,
  fetchWorkItemStatus,
  updateWorkItem,
  loanApplicationDetails
};
