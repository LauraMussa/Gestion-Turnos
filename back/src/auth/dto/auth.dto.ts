import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
  Validate,
} from 'class-validator';
import { EqualPasswordsValidator } from 'src/validators/equal-passwords.validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Mínimo 8 caracteres' })
  @MaxLength(30, { message: 'Máximo 30 caracteres' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, {
    message: 'Debe tener mayúscula, minúscula y número',
  })
  password: string;

  @IsString()
  @IsNotEmpty()
  @Validate(EqualPasswordsValidator)
  repeatPassword: string; 
}

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}
