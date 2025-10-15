import axios from "axios";

const tokenMiddleware = (store) => (next) => (action) => {
  const state = store.getState();
  const userLoginInfo = state.auth.user;
  const token = userLoginInfo?.access_token;
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }

  return next(action);
};

export default tokenMiddleware;
