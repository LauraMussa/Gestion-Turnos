import { Artist } from 'src/artists/entities/artist.entity';
import { Service } from 'src/services/entities/service.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

@Entity()
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  date: Date;

  @Column()
  time: string; // "14:00", "16:30"

  @Column({ default: 'Activo' })
  status: string;

  @Column({ nullable: true })
  description?: string;

  @Column('simple-array', { nullable: true }) // ["url1", "url2", "url3"]
  pictures?: string[];

  @Column({ type: 'uuid' })
  userId: string; // ← UUID string

  @Column()
  serviceId: number;

  @ManyToOne(() => User, (user) => user.appointments)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Service)
  @JoinColumn({ name: 'serviceId' })
  service: Service;

  @Column()
  phone: string;

  @ManyToOne(() => Artist, (artist) => artist.appointments)
  @JoinColumn({ name: 'artistId' })
  artist: Artist;

  @Column()
  artistId: number;
}
