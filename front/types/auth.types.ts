import { User } from "./user.types";

export interface RegisterType {
  name: string;
  email: string;
  password: string;
  repeatPassword: string;
  dateOfBirth: string;
}

export interface LoginType {
  email: string;
  password: string;
}
