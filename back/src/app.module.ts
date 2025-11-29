import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentsModule } from './appointments/appointments.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ServicesModule } from './services/services.module'; // ← ¿ESTÁ?
import { ArtistsService } from './artists/artists.service';
import { ArtistsModule } from './artists/artists.module';
import { WorkingHoursModule } from './working-hours/working-hours.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    AppointmentsModule,
    UsersModule,
    AuthModule,
    ServicesModule,
    ArtistsModule,
    WorkingHoursModule,
  ],
})
export class AppModule {}
