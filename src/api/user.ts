import type { UserResponse } from '../model/user.model';
import apiClient from './apiClient';

export function getUsers() {
  return apiClient.get<UserResponse>(`/users`);
}