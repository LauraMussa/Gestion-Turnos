import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Appointment } from 'src/appointments/entities/appointment.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
  ) {}

  /////// Crea un usuario ///////
  async createUser(
    email: string,
    password: string,
    name: string,
    role: string = 'USER',
  ): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.usersRepository.create({
      email,
      password: hashedPassword,
      name,
      role,
    });
    return this.usersRepository.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findAllWithRelations() {
    const usersWithAppointments = await this.usersRepository.find({
      relations: ['appointments'],
    });

    return usersWithAppointments.filter((user) => user.appointments.length > 0);
  }

  async findUserWithAppointments(id: number) {
    const user = await this.usersRepository.findOne({ where: { id } });

    const appointments = await this.appointmentsRepository.find({
      where: { userId: id },
    });

    const userWithAppointments = await this.usersRepository.findOne({
      where: { id },
      relations: ['appointments'],
    });

    return userWithAppointments;
  }
}
