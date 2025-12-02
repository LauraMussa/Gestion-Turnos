// {
//   "name": "Admin",
//   "email": "admin@gmail.com",
//   "password": "Admin123!",
//   "repeatPassword": "Admin123!",
//   "dateOfBirth":""
// }

import { User } from "./user.types";

export interface RegisterType {
  name: string;
  email: string;
  password: string;
  repeatPassword: string;
  dateOfBirth: string;
}


export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
   signup: (data: any) => Promise<void>; 
}