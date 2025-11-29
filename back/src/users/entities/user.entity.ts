import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Appointment } from '../../appointments/entities/appointment.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  name: string;

  @Column({
    default: 'USER', /////// puede ser USER o ADMIN
  })
  role: string; 

  @OneToMany(() => Appointment, (appointment) => appointment.user)
  appointments: Appointment[];
}
