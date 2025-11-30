import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ArtistsService } from 'src/artists/artists.service';
import { CreateArtistDto } from 'src/artists/entities/artist.entity';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { AdminService } from '../admin.service';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('artists')
@UseGuards(JwtAuthGuard, AdminGuard)

export class ArtistsController {
  constructor(private adminService: AdminService) {}

  @Post('/add-artist')
  create(@Body() createArtistDto: CreateArtistDto) {
    return this.adminService.createArtist(createArtistDto);
  }

  @Get('with-appointments')
  findAllWithAppointments() {
    return this.adminService.findAllWithAppointments();
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.adminService.removeArtist(+id);
  }
}
