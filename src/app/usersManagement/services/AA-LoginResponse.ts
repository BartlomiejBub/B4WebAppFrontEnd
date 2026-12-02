export interface LoginResponse {
    response: string;
    login: string | null;
    email: string | null;
    userRole: string | null;
    userID: number | null;
    token: string | null;
}