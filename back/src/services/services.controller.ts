import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';

import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { ServicesService } from 'src/services/services.service';


@Controller('services')
export class ServicesController {
  constructor(private servicesService: ServicesService) {}

  @Get()  ////// Lista de servicios
  findAll() {
    return this.servicesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.servicesService.findOne(+id);
  }

}
