import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';

import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { ServicesService } from 'src/services/services.service';
import { AdminService } from '../admin.service';

@Controller('services')
@UseGuards(JwtAuthGuard, AdminGuard)
export class ServicesController {
  constructor(private adminService: AdminService) {}

  @Post('create-service') //////// Protegido para admin que crea servicio
  create(@Body() createServiceDto: any) {
    return this.adminService.createService(createServiceDto);
  }
}
