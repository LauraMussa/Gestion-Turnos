import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Artist } from 'src/artists/entities/artist.entity';
import { Service } from 'src/services/entities/service.entity';
import { WorkingHours } from 'src/working-hours/entities/working-hours.entity';

import { AdminService } from './admin.service';
import { ArtistsController } from './controllers/artists.admin.controller';
import { ServicesController } from './controllers/services.admin.controller';
import { WorkingHoursController } from './controllers/working-hours.admin.controller';
import { UsersController } from './controllers/users.admin.controller';
import { User } from 'src/users/entities/user.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Artist, Service, WorkingHours,User])],
  controllers: [
    ArtistsController,
    ServicesController,
    WorkingHoursController,
    UsersController
  ],
  providers: [AdminService],
})
export class AdminModule {}
