import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Appointment } from 'src/appointments/entities/appointment.entity';
import { UpdateUserDto } from './dtos/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
  ) {}

  async createUser(
    email: string,
    password: string,
    name: string,
    role: string = 'USER',
    dateOfBirth?: string,
  ): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.usersRepository.create({
      email,
      password: hashedPassword,
      name,
      role,
      dateOfBirth,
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

  async findUserWithAppointments(id: string) {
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

  async findUserById(id: string) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`Usuario #${id} no encontrado`);
    }
    return {
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        appointments: user.appointments,
      },
    };
  }

  async updateUserInfo(id: string, values: UpdateUserDto) {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`Usuario #${id} no encontrado`);
    }

    if (values.password) {
      values.password = await bcrypt.hash(values.password, 10);
    }

    await this.usersRepository.update(id, values);

    const updatedUser = await this.usersRepository.findOne({ where: { id } });
    
    if (!updatedUser) {
      throw new NotFoundException('Error al recuperar usuario actualizado');
    }
    
    const { password, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }
}
