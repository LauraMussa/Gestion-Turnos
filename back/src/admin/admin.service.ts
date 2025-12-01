import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment } from 'src/appointments/entities/appointment.entity';
import { Artist } from 'src/artists/entities/artist.entity';
import { Service } from 'src/services/entities/service.entity';
import { User } from 'src/users/entities/user.entity';
import { WorkingHours } from 'src/working-hours/entities/working-hours.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Artist)
    private artistsRepository: Repository<Artist>,
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
    @InjectRepository(WorkingHours)
    private workingHoursRepository: Repository<WorkingHours>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
  ) {}

  async createArtist(createArtistDto: { name: string; specialty: string }) {
    const artist = this.artistsRepository.create(createArtistDto);
    return this.artistsRepository.save(artist);
  }

  async findAllWithAppointments() {
    return this.artistsRepository.find({
      relations: ['appointments'], // ← Carga turnos
      where: { isActive: true },
    });
  }

  async removeArtist(id: number) {
    const artist = await this.artistsRepository.findOne({ where: { id } });
    if (!artist) {
      throw new NotFoundException(`Artist #${id} not found`);
    }
    await this.artistsRepository.update(id, {
      isActive: false, // lo desactiva no lo elimina
    });
    return { message: `Artist ${artist.name} desactivado` };
  }

  async createService(createServiceDto: {
    name: string;
    price: number;
    description?: string;
  }) {
    const service = this.servicesRepository.create(createServiceDto);
    return this.servicesRepository.save(service);
  }

  async removeHours(id: number) {
    const workingHours = await this.workingHoursRepository.findOne({
      where: { id },
    });
    if (!workingHours) {
      throw new NotFoundException(`Horarios #${id} not found`);
    }
    await this.workingHoursRepository.delete(id);
    return {
      message: `Horarios ${workingHours.day} artista ${workingHours.artistId} eliminados`,
    };
  }

  async findAllHours() {
    return this.workingHoursRepository.find({
      order: { artistId: 'ASC', day: 'ASC' },
    });
  }

  async createHours(createWorkingHoursDto: {
    artistId: number;
    day: string;
    times: string[];
  }) {
    // Valida horarios únicos por artista/día
    const existing = await this.workingHoursRepository.findOne({
      where: {
        artistId: createWorkingHoursDto.artistId,
        day: createWorkingHoursDto.day,
      },
    });

    if (existing) {
      throw new BadRequestException(
        `Horarios para ${createWorkingHoursDto.day} de artista ${createWorkingHoursDto.artistId} ya existen`,
      );
    }

    const workingHours = this.workingHoursRepository.create(
      createWorkingHoursDto,
    );
    return this.workingHoursRepository.save(workingHours);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findAllWithRelations() {
    const usersWithAppointments = await this.usersRepository.find({
      relations: ['appointments'],
    });

    return usersWithAppointments.filter((user) => user.appointments.length > 0);
  }

  async findAllUsers() {
    return this.usersRepository.find();
  }

  async getAllAppointments() {
    return this.appointmentRepository.find();
  }
}
