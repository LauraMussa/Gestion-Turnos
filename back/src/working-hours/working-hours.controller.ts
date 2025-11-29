import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { WorkingHoursService } from './working-hours.service';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@Controller('working-hours')
export class WorkingHoursController {
  constructor(private workingHoursService: WorkingHoursService) {}

  @Post()
  @UseGuards(JwtAuthGuard, AdminGuard)  
  create(@Body() createWorkingHoursDto: any) {
    return this.workingHoursService.create(createWorkingHoursDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, AdminGuard)
  findAll() {
    return this.workingHoursService.findAll();
  }

  @Get('artist/:artistId')
  findByArtist(@Param('artistId') artistId: string) {
    return this.workingHoursService.findByArtist(+artistId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  remove(@Param('id') id: string) {
    return this.workingHoursService.remove(+id);
  }
}
