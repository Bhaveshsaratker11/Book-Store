// Small helpers for the logged-in user. We keep the token in the browser's localStorage.

// save token + name after a successful login or signup
export const saveLogin = (data) => {
  localStorage.setItem('token', data.token);
  localStorage.setItem('userName', data.user.name);
};

export const getToken = () => localStorage.getItem('token');

export const getUserName = () => localStorage.getItem('userName');

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userName');
};

// axios config that sends the token, the backend checks it on every book request
export const authHeader = () => ({
  headers: { Authorization: `Bearer ${getToken()}` },
});
