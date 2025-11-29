import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ServicesService } from './services.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { AdminGuard } from 'src/auth/guards/admin.guard';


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

  @Post('create-service')  //////// Protegido para admin que crea servicio
  @UseGuards(JwtAuthGuard, AdminGuard)
  create(@Body() createServiceDto: any) {
    return this.servicesService.create(createServiceDto);
  }
}
