import { AppFilter } from 'src/types/AppTypes';
import {
  CreateAppointmentDto,
  UpdateAppointmentDTO,
} from './dtos/appointments.dto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment } from './entities/appointment.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Service } from 'src/services/entities/service.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async createAppointment(
    createAppointmentDto: CreateAppointmentDto,
    userId: number,
  ) {
    ///// valida que el service exista
    const service = await this.servicesRepository.findOne({
      where: { id: createAppointmentDto.serviceId },
    });
    if (!service) {
      throw new BadRequestException(
        `Servicio ID ${createAppointmentDto.serviceId} no existe`,
      );
    }

    /////// valida que el turno no este ocupado
    const existingAppointment = await this.appointmentsRepository.findOne({
      where: {
        date: new Date(createAppointmentDto.date),
        time: createAppointmentDto.time,
        tattooist: createAppointmentDto.tattooist,
      },
    });

    if (existingAppointment) {
      throw new BadRequestException(
        `Horario ${createAppointmentDto.time}hs con ${createAppointmentDto.tattooist} ya ocupado`,
      );
    }

    const appointment = this.appointmentsRepository.create({
      date: new Date(createAppointmentDto.date),
      time: createAppointmentDto.time,
      tattooist: createAppointmentDto.tattooist,
      description: createAppointmentDto.description,
      pictures: createAppointmentDto.pictures || [],
      phone: createAppointmentDto.phone,
      userId,
      serviceId: createAppointmentDto.serviceId,
      status: 'Activo',
    });

    return this.appointmentsRepository.save(appointment);
  }

  async getAvailableTimes(date: string, tattooist: string) {
    const allTimes = [
      '08:00',
      '09:00',
      '10:00',
      '11:00',
      '15:00',
      '16:00',
      '17:00',
      '18:00',
      '19:00',
      '20:00'
    ]; // Horarios fijos
    const dateObj = new Date(date);

    ////// horarios OCUPADOS
    const occupiedTimes = await this.appointmentsRepository
      .find({
        where: {
          date: dateObj,
          tattooist,
          status: 'Activo',
        },
      })
      .then((apps) => apps.map((app) => app.time));

    /////// horarios DISPONIBLES
    const availableTimes = allTimes.filter(
      (time) => !occupiedTimes.includes(time),
    );

    return {
      date,
      tattooist,
      allTimes,
      occupiedTimes,
      availableTimes,
    };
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
