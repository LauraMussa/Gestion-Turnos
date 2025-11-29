
import { AppFilter } from 'src/types/AppTypes';
import {
  UpdateAppointmentDTO,
} from './dtos/appointments.dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment } from './entities/appointment.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

 async createAppointment(createAppointmentDto: any, userId: string) {
    const appointment = this.appointmentsRepository.create({
      ...createAppointmentDto,
      userId,  // ← DEL TOKEN
      status: 'Activo',  // ← DEFAULT
    });
    return this.appointmentsRepository.save(appointment);
  }
  async getAllAppointments() {
    return 'Obteniendo todos los turnos';
  }

  async getAppointmentsByUser(userId: string) {
    return 'Obteniendo turnos por usuario';
  }

  async getAppointmentsById(id: string) {
    return 'Obteniendo turnos por id de appointments';
  }

  async getFilteredAppointments(appId: string, filters?: AppFilter) {
    return 'Filtrando turnos por estado, fecha o servicio';
  }

 

  async updateAppointment(appointment: UpdateAppointmentDTO) {
    return 'Actualizando turno';
  }

  async deleteAppointment() {
    return 'Eliminando turno';
  }
}
