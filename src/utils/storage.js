const store = {
  users: [],
  devices: [],
  complaints: []
};

export const getStore = () => store;

export const resetStore = () => {
  store.users = [];
  store.devices = [];
  store.complaints = [];
};
