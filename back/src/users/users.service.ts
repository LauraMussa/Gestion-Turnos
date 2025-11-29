import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  /////// Crea un usuario ///////
  async createUser(
    email: string,
    password: string,
    name: string,
  ): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.usersRepository.create({
      email,
      password: hashedPassword,
      name,
    });
    return this.usersRepository.save(user);
  }

  /////// Encuentra uduario por mail ///////
  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  /////// Encuentra usuarios con turnos ///////
  async findAllWithRelations() {
    const usersWithAppointments = await this.usersRepository.find({
      relations: ['appointments'],
    });

    return usersWithAppointments.filter((user) => user.appointments.length > 0);
  }
}
