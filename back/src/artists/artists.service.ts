import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Artist } from './entities/artist.entity';

@Injectable()
export class ArtistsService {
  constructor(
    @InjectRepository(Artist)
    private artistsRepository: Repository<Artist>,
  ) {}

  async create(createArtistDto: { name: string; specialty: string }) {
    const artist = this.artistsRepository.create(createArtistDto);
    return this.artistsRepository.save(artist);
  }

  async findAll() {
    return this.artistsRepository.find({ where: { isActive: true } });
  }

  async findOne(id: number) {
    const artist = await this.artistsRepository.findOne({ where: { id } });
    if (!artist) {
      throw new NotFoundException(`Artista #${id} no encontrado`);
    }
    return artist;
  }

  async remove(id: number) {
    const artist = await this.artistsRepository.findOne({ where: { id } });
    if (!artist) {
      throw new NotFoundException(`Artista #${id} no encontrado`);
    }
    await this.artistsRepository.softDelete(id);  // Soft delete no se elimina completamente cambia isActive a false
    return { message: `Artista ${artist.name} desactivado` };
  }
}
