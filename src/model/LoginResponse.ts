
export interface LoginResponse {
    status: number;
    title: string;
    timestamp: number;
    data: LoginData;
}

export interface LoginData {
    token: string;
    refreshToken: string;
    type: string;
    user: LoginUser;
    roles: LoginRole[];
    permissions: LoginPermission[];
}

export interface LoginUser {
    id: number;
    username: string;
    nickName: string;
    profile: string | null;
    enabled: boolean;
    mustChangePassword: boolean;
    createdAt: string | null;
    updatedAt: string | null;
    roles: LoginRole[] | null;
}

export interface LoginRole {
    id: number;
    code: string;
    name: string;
}

export interface LoginPermission {
    id: number;
    code: string;
    name: string;
    description: string;
}
