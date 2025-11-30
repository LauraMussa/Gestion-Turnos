import {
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
import { PasswordValidator } from 'src/validators/password-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsOptional()
  dateOfBirth: string;


  @IsString()
  @IsNotEmpty()
  @Validate(PasswordValidator, {
    message: 'La contraseña no cumple requisitos',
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
