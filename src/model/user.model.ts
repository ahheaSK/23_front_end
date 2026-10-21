import type { ApiPageResponse } from './api-response.model';
import type { Role } from './role.model';

export interface User {
  id?: number;
  username: string;
  nickName: string;
  profile: string | null;
  enabled: boolean;
  mustChangePassword: boolean;
  createdAt: string | null;
  updatedAt: string | null;
  roles: Role[];
}

export type UserResponse = ApiPageResponse<User>;