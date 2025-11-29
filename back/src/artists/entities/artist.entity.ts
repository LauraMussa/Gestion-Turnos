import { IsNotEmpty, IsString } from "class-validator";
import { Appointment } from "src/appointments/entities/appointment.entity";
import { Column, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Artist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string; 

  @Column()
  specialty: string;  // "Realismo", "Minimalista", "Color"

  @Column({ default: true })
  isActive: boolean;

  @DeleteDateColumn()  
  deletedAt?: Date; 

  @OneToMany(() => Appointment, appointment => appointment.artist)  // ← NUEVO
  appointments: Appointment[]; 
}

export class CreateArtistDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  specialty: string;
}