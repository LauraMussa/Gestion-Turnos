import {
  IsDateString,
  IsEnum,
  IsMobilePhone,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { AppStatus } from 'src/types/AppTypes';

export class CreateAppointmentDto {
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @IsString()
  @IsNotEmpty()
  time: string;

  @IsString()
  @IsNotEmpty()
  tattooist: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString({ each: true })
  @IsOptional()
  pictures?: string[];

  @IsNumber()
  @Min(1, { message: 'serviceId debe ser mayor a 0' })
  serviceId: number;

  @IsMobilePhone(
    'es-AR',
    {},
    { message: 'Teléfono inválido (ej: +5491123456789)' },
  )
  @IsNotEmpty()
  phone: string;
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
