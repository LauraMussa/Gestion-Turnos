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


}
