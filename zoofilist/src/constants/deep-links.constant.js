const PET_OWNER_DEEP_LINKS = {
  petProfileScreen: {
    action: 'deep_link://pets/:petId',
    payload: ['petId', 'petName'],
  },
  servicesScreen: {
    action: 'deep_link://services/:serviceId',
    payload: ['serviceId'],
  },
  profileScreen: {
    action: 'deep_link://profile/:initialTab',
    payload: ['initialTab'],
  },
};

const PSP_DEEP_LINKS = {
  addInsuranceScreen: {
    action: 'deep_link://addInsurance',
    payload: [],
  },
  quizScreen: {
    action: 'deep_link://startQuiz',
    payload: [],
  },
  profileScreen: {
    action: 'deep_link://account/:initialTab',
    payload: ['initialTab'],
  },
};

const BOTH_DEEP_LINKS = {
  profileScreen: {
    action: 'deep_link://account/:initialTab',
    payload: ['initialTab'],
  },
  notification: { 
    action: 'deep_link://account/notification',
    payload: ['initialTab'],
  },
};

module.exports = {
  PET_OWNER_DEEP_LINKS,
  PSP_DEEP_LINKS,
  BOTH_DEEP_LINKS,
};