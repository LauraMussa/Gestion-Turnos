import { Controller, Get } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';

@Controller({})
export class AppointmentsController {
  appointmentsService: AppointmentsService;

  constructor(appointmentsService: AppointmentsService) {
    this.appointmentsService = appointmentsService;
  }

  @Get('/appointments')
  async getAllAppointments() {
    return this.appointmentsService.getAllAppointments();
  }

  @Get('/appointments/:appId')
  async getAppointmentsById() {
    return this.appointmentsService.getAppointmentsById();
  }
  @Get('/appointments/users/:userId')
  async getAppointmentsByUser() {
    return this.appointmentsService.getAppointmentsByUser();
  }
}
