export enum TopUpStatusType {

  Draft = 'DRAFT',
  RequestCall = 'REQUEST_CALL',
  Disbursement = 'DISBURSEMENT',
  ActionNeeded = 'ACTION_NEEDED',
  NewApplication = 'NEW_APPLICATION',
  DeliveryInProcess = 'DELIVERY_IN_PROCESS',
  PendingContract = 'PENDING_CONTRACT',

  UnderReview = 'Under Review',
  PendingDoc = 'Pending doc',
  Restudy = 'Restudy',

  PendingNote= "Pending Note",

  Initiation = 'Initiation',
  InDraft = 'Document Review',
  Approved = 'Qarar',
}

export const topUpFinanceData = [
  {
    title: 'Top-up Finance Application',
    message: 'We’ve reviewed and approved your application.',
    state: 'Approved',
    actionText: 'Continue',
    type: TopUpStatusType.Approved,
    navigateTo: 'Dashboard',
  },
  {
    title: 'Top-up Finance',
    message: 'You will receive a call shortly to +966*** *** 234 in order to confirm and finish your application (No. 49484).',
    state: 'Request Call Again',
    actionText: 'Continue',
    type: TopUpStatusType.RequestCall,
    navigateTo: '',
  },
  {
    title: 'Top-up Finance',
    message: 'The amount will be credited to your account within 24 hours.',
    state: 'Disbursement',
    actionText: 'View Details',
    type: TopUpStatusType.Disbursement,
    navigateTo: '',
  },
  {
    title: 'Top-up Finance Application',
    message: 'To proceed with your application, we need additional documents.',
    state: 'Action Needed',
    actionText: 'Go to Application',
    type: TopUpStatusType.ActionNeeded,
    navigateTo: '',
  },
  {
    title: 'Top-up Finance Application',
    message: 'Physical commodity delivery under process. Our team will call you for further details and process.',
    state: null,
    actionText: 'Delivery in process',
    type: TopUpStatusType.DeliveryInProcess,
    navigateTo: '',
  },
  {
    title: 'Top-up Finance Application',
    message:
      'Your digital contract is pending signing. Please review document and sign.',
    state: null,
    actionText: 'Pending Contract Signing',
    type: TopUpStatusType.PendingContract,
    navigateTo: '',
  },
  {
    title: 'Top-up Finance Application',
    message:
      'Your promissory note is awaiting acceptance. Please check the SMS you received from Nafith.',
    state: null,
    actionText: 'Pending Promissory Note',
    type: TopUpStatusType.PendingNote,
    navigateTo: '',
  },
  {
    title: 'Top-up Finance Application',
    message: '3 steps to go! Continue Now',
    state: 'In Draft',
    actionText: 'Continue',
    type: TopUpStatusType.Initiation,
    navigateTo: 'LoanApplication',
  },
  {
    title: 'Apply for a Top-up Finance',
    message: 'Top-up an existing finance with up to 100,000',
    state: null,
    actionText: 'Apply Now',
    type: TopUpStatusType.NewApplication,
    navigateTo: 'LoanApplication',
  },
  {
    title: 'Top-up Finance Application',
    message: '',
    // message: 'Your application (No. 49484) is being checked by our team and you will be notified of the result within 48 hours.',
    state: 'Under Review',
    actionText: '',
    type: TopUpStatusType.InDraft,
    navigateTo: '',
  },
  {
    title: 'Top-up Finance Application',
    message: 'To proceed with your application, we need additional documents.',
    state: 'Action Needed',
    actionText: 'Go to Application',
    type: TopUpStatusType.PendingDoc,
    navigateTo: 'AdditionalDocument',
  },
];
