export interface LoginData {
  contrasena: string;
  usuario: string;
}

export interface ILoginService {
  refreshToken(): Promise<string>;
}
