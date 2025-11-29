import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { WorkingHoursService } from 'src/working-hours/working-hours.service';


@Controller('working-hours')
export class WorkingHoursController {
  constructor(private workingHoursService: WorkingHoursService) {}

  @Get('artist/:artistId')
  findByArtist(@Param('artistId') artistId: string) {
    return this.workingHoursService.findByArtist(+artistId);
  }

}
