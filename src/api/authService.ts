import api from "./axios";

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  access_token: string;
  token_type: string;
}

export const login = async (data: LoginRequest) => {
  const response = await api.post<LoginResponse>("/auth/login-json", data);
  return response.data;
};