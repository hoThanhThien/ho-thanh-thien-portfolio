import { http } from './http';
import type { AuthResponse, ForgotPasswordResponse, User } from '../types/api';

export async function login(input: { email: string; password: string }) {
  const { data } = await http.post<AuthResponse>('/auth/login', input);
  return data;
}

export async function register(input: { fullName: string; email: string; password: string }) {
  const { data } = await http.post<AuthResponse>('/auth/register', input);
  return data;
}

export async function forgotPassword(input: { email: string }) {
  const { data } = await http.post<ForgotPasswordResponse>('/auth/forgot-password', input);
  return data;
}

export async function getCurrentUser() {
  const { data } = await http.get<User>('/auth/me');
  return data;
}
