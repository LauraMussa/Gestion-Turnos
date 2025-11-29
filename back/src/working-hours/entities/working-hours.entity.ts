import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class WorkingHours {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  artistId: number;

  @Column()
  day: string;  

  @Column('simple-array')
  times: string[];  ////// array de horarios ["14:00", "15:00", "16:00", "17:00"]
}