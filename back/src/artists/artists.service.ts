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
  
  async findAllWithAppointments() {
    return this.artistsRepository.find({
      relations: ['appointments'], // ← Carga turnos
      where: { isActive: true },
    });
  }

  async remove(id: number) {
    const artist = await this.artistsRepository.findOne({ where: { id } });
    if (!artist) {
      throw new NotFoundException(`Artist #${id} not found`);
    }
    await this.artistsRepository.update(id, {
      isActive: false, // lo desactiva no lo elimina
    });
    return { message: `Artist ${artist.name} desactivado` };
  }
}
