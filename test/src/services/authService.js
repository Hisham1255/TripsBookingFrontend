export const getToken = () => localStorage.getItem("token");

export const logout = () => {
  localStorage.clear();
  window.location.href = "/login";
};


export const saveAuthData = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    localStorage.setItem("empn", data.empn);
  };