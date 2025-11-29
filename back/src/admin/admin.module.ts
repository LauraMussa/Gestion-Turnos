import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Artist } from 'src/artists/entities/artist.entity';
import { Service } from 'src/services/entities/service.entity';
import { WorkingHours } from 'src/working-hours/entities/working-hours.entity';

import { AdminService } from './admin.service';
import { ArtistsController } from './controllers/artists.controller';
import { ServicesController } from './controllers/services.controller';
import { WorkingHoursController } from './controllers/working-hours.controller';


@Module({
  imports: [TypeOrmModule.forFeature([Artist, Service, WorkingHours])],
  controllers: [
    ArtistsController,
    ServicesController,
    WorkingHoursController,
  ],
  providers: [AdminService],
})
export class AdminModule {}
