import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkingHoursService } from './working-hours.service';
import { WorkingHours } from './entities/working-hours.entity';
import { WorkingHoursController } from './working-hours.controller';

@Module({
  imports: [TypeOrmModule.forFeature([WorkingHours])],
  providers: [WorkingHoursService],
  controllers: [WorkingHoursController],
  exports: [WorkingHoursService],
})
export class WorkingHoursModule {}
