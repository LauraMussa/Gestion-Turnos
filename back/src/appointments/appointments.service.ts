import { Injectable } from '@nestjs/common';

@Injectable()
export class AppointmentsService {
  async getAllAppointments() {
    return 'Obteniendo todos los turnos';
  }
  async getAppointmentsByUser() {
    return 'Obteniendo turnos por usuario';
  }
  async getAppointmentsById() {
    return 'Obteniendo turnos por id de appointments';
  }
}
