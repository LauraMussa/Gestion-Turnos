import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { WorkingHours } from './entities/working-hours.entity';

@Injectable()
export class WorkingHoursService {
  constructor(
    @InjectRepository(WorkingHours)
    private workingHoursRepository: Repository<WorkingHours>,
  ) {}

  async create(createWorkingHoursDto: {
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

  async findAll() {
    return this.workingHoursRepository.find({
      order: { artistId: 'ASC', day: 'ASC' },
    });
  }

  async findByArtist(artistId: number) {
    return this.workingHoursRepository.find({
      where: { artistId },
      order: { day: 'ASC' },
    });
  }

  async findByArtistAndDay(artistId: number, day: string) {
    return this.workingHoursRepository.findOne({
      where: { artistId, day },
    });
  }

  async remove(id: number) {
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
}
