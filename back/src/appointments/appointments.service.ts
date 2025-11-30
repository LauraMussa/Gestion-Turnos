import { AppFilter } from 'src/types/AppTypes';
import {
  CreateAppointmentDto,
  UpdateAppointmentDTO,
} from './dtos/appointments.dto';
import { BadRequestException, Injectable, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment } from './entities/appointment.entity';
import { Like, Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { Service } from 'src/services/entities/service.entity';

import { Artist } from 'src/artists/entities/artist.entity'; // ← NUEVO

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
    @InjectRepository(Artist) 
    private artistsRepository: Repository<Artist>,
  ) {}
  
  private extractHour(time: string): string {
    return time.split(':')[0];
  }

  async createAppointment(
    createAppointmentDto: CreateAppointmentDto,
    userId: string,
   
  ) {
    ////// Valida si SERVICE existe
    const service = await this.servicesRepository.findOne({
      where: { id: createAppointmentDto.serviceId },
    });
    if (!service) {
      throw new BadRequestException(
        `Servicio ID ${createAppointmentDto.serviceId} no existe`,
      );
    }

    // ///Valida si ARTIST existe
    const artist = await this.artistsRepository.findOne({
      where: { id: createAppointmentDto.artistId, isActive: true },
    });
    if (!artist) {
      throw new BadRequestException(
        `Artista ID ${createAppointmentDto.artistId} no existe o está inactivo`,
      );
    }

    // Valida TURNO OCUPADO
    const requestedHour = this.extractHour(createAppointmentDto.time); // "15"
    const existingAppointmentsSameHour = await this.appointmentsRepository.find(
      {
        where: {
          date: new Date(createAppointmentDto.date),
          artistId: createAppointmentDto.artistId,
          time: Like(`${requestedHour}:%`), 
        },
      },
    );

    if (existingAppointmentsSameHour.length > 0) {
      const occupiedTime = existingAppointmentsSameHour[0].time;
      const nextHour = parseInt(requestedHour) + 1;
      throw new BadRequestException(
        `Artista ${artist.name} ocupado ${requestedHour}:00hs (${occupiedTime}). ` +
          `Próximo disponible: ${nextHour}:00hs`,
      );
    }
    // Crea el turno
    const appointment = this.appointmentsRepository.create({
      date: new Date(createAppointmentDto.date),
      time: createAppointmentDto.time,
      description: createAppointmentDto.description,
      pictures: createAppointmentDto.pictures || [],
      phone: createAppointmentDto.phone,
      userId,
      serviceId: createAppointmentDto.serviceId,
      artistId: createAppointmentDto.artistId, 
      status: 'Activo',
      // supabaseUserId: req.user.supabaseUserId, 
    });

    return this.appointmentsRepository.save(appointment);
  }

  async getAvailableTimes(date: string, artistId: number) {
    // ← tattooist → artistId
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
      '20:00',
    ];
    const dateObj = new Date(date);

    // Horarios OCUPADOS por ARTISTA específico
    const occupiedTimes = await this.appointmentsRepository
      .find({
        where: {
          date: dateObj,
          artistId, // ← CAMBIA
          status: 'Activo',
        },
      })
      .then((apps) => apps.map((app) => app.time));

    const availableTimes = allTimes.filter(
      (time) => !occupiedTimes.includes(time),
    );

    return {
      date,
      artistId,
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
