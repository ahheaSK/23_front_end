import type { LoginRequest } from '../model/LoginRequest';
import type { LoginResponse } from '../model/LoginResponse';
import apiClient from './apiClient';

export function login(data: LoginRequest) {
  return apiClient.post<LoginResponse>('/auth/login', data);
}