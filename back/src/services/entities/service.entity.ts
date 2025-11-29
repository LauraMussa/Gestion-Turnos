import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;  // "Cover Up", "Continuar Tatuaje", "Linework", etc

  @Column()
  price: number;  // 50000, 80000, etc

  @Column({ nullable: true })
  description?: string;

  @Column({ default: true })
  isActive: boolean;
}
