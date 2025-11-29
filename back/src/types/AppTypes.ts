export type AppFilter = {
  status?: string;
  date?: string;
  service?: string;
};

export enum AppStatus {
  active = 'Activo',
  cancelled = 'Cancelado',
}

export type Appointment = {
  date: string;
  service: string;
  status: AppStatus;
  userId: string;
};
