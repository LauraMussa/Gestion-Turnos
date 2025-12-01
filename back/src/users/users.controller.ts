import {
  Controller,
  Get,
  Param,
  Req,
  UseGuards,
  UnauthorizedException,
  Put,
  Body,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { UpdateUserDto } from './dtos/user.dto';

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

  @Get('/:userId')
  @UseGuards(JwtAuthGuard)
  async getUserById(@Param('userId') requestedId: string, @Req() req: any) {
    const loggedId = req.user.userId;
    if (requestedId !== loggedId) {
      throw new UnauthorizedException(
        'No tienes permisos para ver datos de usuario',
      );
    }
    return this.userService.findUserById(requestedId);
  }

  @Put('update-info/:userId')
  @UseGuards(JwtAuthGuard)
  async updateUserInfo(
    @Param('userId') requestedId: string,
    @Req() req: any,
    @Body() values: UpdateUserDto,
  ) {
    const loggedId = req.user.userId;
    if (requestedId !== loggedId) {
      throw new UnauthorizedException(
        'No tienes permisos para editar datos de usuario',
      );
    }
    return this.userService.updateUserInfo(loggedId, values);
  }
}
