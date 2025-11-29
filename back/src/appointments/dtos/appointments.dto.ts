import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { AppStatus } from 'src/types/AppTypes';

export class CreateAppointmentDTO {
  @IsUUID() 
  @IsNotEmpty({ message: 'userId es requerido' })
  userId: string;  

  @IsString()
  @IsNotEmpty()
  @IsEnum(AppStatus)
  status: AppStatus;

  @IsString()
  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsString()
  @IsNotEmpty()
  service: string;
}

export class UpdateAppointmentDTO {
  @IsString()
  @IsOptional()
  @IsEnum(AppStatus)
  status: AppStatus;

  @IsString()
  @IsOptional()
  @IsDateString()
  date: string;

  @IsString()
  @IsOptional()
  service: string;
}
