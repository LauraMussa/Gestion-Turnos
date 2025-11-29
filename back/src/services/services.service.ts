import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async findAll() {
    return this.servicesRepository.find({ where: { isActive: true } });
  }

  async create(createServiceDto: { name: string; price: number; description?: string }) {
    const service = this.servicesRepository.create(createServiceDto);
    return this.servicesRepository.save(service);
  }

  async findOne(id: number) {
    return this.servicesRepository.findOne({ where: { id } });
  }
}
