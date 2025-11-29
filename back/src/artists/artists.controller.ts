import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { ArtistsService } from './artists.service';
import { CreateArtistDto } from './entities/artist.entity';

@Controller('artists')
export class ArtistsController {
  constructor(private artistsService: ArtistsService) {}

  @Post('/add-artist')
  @UseGuards(JwtAuthGuard, AdminGuard)
  create(@Body() createArtistDto: CreateArtistDto) {
    return this.artistsService.create(createArtistDto);
  }

  @Get()
  findAll() {
    return this.artistsService.findAll();
  }

  @Get('with-appointments') 
  @UseGuards(JwtAuthGuard, AdminGuard)
  findAllWithAppointments() {
    return this.artistsService.findAllWithAppointments();
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  remove(@Param('id') id: string) {
    return this.artistsService.remove(+id);
  }
}
