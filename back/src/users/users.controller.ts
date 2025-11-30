import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';

@Controller('users')
//////// Con esto protejo todas las rutas ////////
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private userService: UsersService) {}

  @Get('with-appointments')
  async findAllWithAppointments() {
    return this.userService.findAllWithRelations();
  }

  @Get('my-appointments')
  @UseGuards(JwtAuthGuard)
  async getMyAppointments(@Req() req: any) {
    const userId = req.user.userId;
    return this.userService.findUserWithAppointments(userId);
  }



}
