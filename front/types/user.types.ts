export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN'; // Tipado estricto para el rol
  dateOfBirth?: string;
}
