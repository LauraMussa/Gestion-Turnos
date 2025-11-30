import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  Validate,
} from 'class-validator';
import { EqualPasswordsValidator } from 'src/validators/equal-passwords.validator';

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  @IsDateString()
  dateOfBirth: string;

  @MaxLength(20, { message: 'La contraseña debe tener máximo 20 caracteres' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6, { message: 'Password debe tener mínimo 6 caracteres' })
  @MaxLength(20, { message: 'La contrase;a debe tener maximo 20 caracteres' })
  @Matches(/(?=.*[a-z])(?=.*[A-Z])/, {
    message: 'La contraseña debe tener al menos una mayúscula y una minúscula',
  })
  @Matches(/(?=.*\d)/, {
    message: 'La contraseña debe tener al menos un número',
  })
  @Matches(/(?=.*[@$!%*?&-.])/, {
    message: 'La contraseña debe tener al menos un caracter especial ',
  })
  password: string;

  @IsString()
  @IsNotEmpty()
  @Validate(EqualPasswordsValidator) // ← Valida que coincidan
  repeatPassword: string;

  @IsString()
  supabaseId?: string;
}

export class UpdateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  name: string;

  @IsString()
  @IsDateString()
  dateOfBirth: string;

  @MaxLength(20, { message: 'La contraseña debe tener máximo 20 caracteres' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6, { message: 'Password debe tener mínimo 6 caracteres' })
  @MaxLength(20, { message: 'La contrase;a debe tener maximo 20 caracteres' })
  @Matches(/(?=.*[a-z])(?=.*[A-Z])/, {
    message: 'La contraseña debe tener al menos una mayúscula y una minúscula',
  })
  @Matches(/(?=.*\d)/, {
    message: 'La contraseña debe tener al menos un número',
  })
  @Matches(/(?=.*[@$!%*?&-.])/, {
    message: 'La contraseña debe tener al menos un caracter especial ',
  })
  password: string;
}
