import { Controller, Get, UseGuards } from '@nestjs/common';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { AdminService } from '../admin.service';

@Controller('/appointments')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AppointmentControllers {
  constructor(private adminService: AdminService) {}

  @Get('/')
  async getAllAppointments() {
    return this.adminService.getAllAppointments();
  }
}
