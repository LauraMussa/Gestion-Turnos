import type { AppFilter } from 'src/types/AppTypes';
import {
  CreateAppointmentDto,
  UpdateAppointmentDTO,
} from './dtos/appointments.dto';
import {
  Controller,
  Get,
  Param,
  Post,
  Put,
  Body,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';

@Controller('appointments')
@UseGuards(JwtAuthGuard)
export class AppointmentsController {
  constructor(private appointmentsService: AppointmentsService) {}

  @Get('/')
  async getAllAppointments() {
    return this.appointmentsService.getAllAppointments();
  }

  @Get('/:appId')
  async getAppointmentsById(@Param() appId: string) {
    return this.appointmentsService.getAppointmentsById(appId); // Esto me devuelve el objeto completo
  }

  @Get('/users/:userId')
  async getAppointmentsByUser(@Param() userId: string) {
    return this.appointmentsService.getAppointmentsByUser(userId); //Esto devoleria un array
  }

  @Get('/:appId')
  async getFilteredAppointments(
    @Param('appId') appId: string,
    @Query() filters: AppFilter,
  ) {
    return this.appointmentsService.getFilteredAppointments(appId, filters);
  }

  @Get('available/:date/:tattooist')
  async getAvailableTimes(
    @Param('date') date: string,
    @Param('tattooist') tattooist: string,
  ) {
    return this.appointmentsService.getAvailableTimes(date, tattooist);
  }

  @Post('create-app')
  create(@Body() createAppointmentDto: CreateAppointmentDto, @Request() req) {
    return this.appointmentsService.createAppointment(
      createAppointmentDto,
      req.user.userId,
    );
  }

  @Put('/update-app')
  async updateAppointment(@Body() appointment: UpdateAppointmentDTO) {
    return this.appointmentsService.updateAppointment(appointment);
  }

  @Delete('/delete-app')
  async deleteAppointment() {
    return this.appointmentsService.deleteAppointment();
  }
}
