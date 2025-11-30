import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { AdminService } from '../admin.service';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('users')
//////// Con esto protejo todas las rutas ////////
@UseGuards(JwtAuthGuard, AdminGuard)

export class UsersController {
  constructor(private adminService: AdminService) {}

  @Get('with-appointments')
  async findAllWithAppointments() {
    return this.adminService.findAllWithRelations();
  }

  @Get()
  async getAllUsers() {
    return this.adminService.findAllUsers();
  }
}
