import axios from "axios";

export const register = async (userData) => {
  const response = await axios.post("http://localhost:8081/api/auth/register", userData, {
    withCredentials: true, // optional, only if backend sets cookies
  });
  return response.data;
};

export const login = async (credentials) => {
  const response = await axios.post("http://localhost:8081/api/auth/login", credentials, {
    withCredentials: true,
  });
  return response.data;
};
