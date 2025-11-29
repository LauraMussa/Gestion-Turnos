import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'passwordStrength', async: false })
export class PasswordValidator implements ValidatorConstraintInterface {
  validate(password: string): boolean {
    const hasMinLength = password.length >= 8;
    const hasMaxLength = password.length <= 30;
    const hasLowercase = /[a-z]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>-]/.test(password);

    return hasMinLength && hasMaxLength && hasLowercase && hasUppercase && hasNumber && hasSpecialChar;
  }

  defaultMessage(args: ValidationArguments): string {
    const password = args.value as string;
    const errors: string[] = [];  

    if (password.length < 8) errors.push('Mínimo 8 caracteres');
    if (password.length > 30) errors.push('Máximo 30 caracteres');
    if (!/[a-z]/.test(password)) errors.push('Falta minúscula (a-z)');
    if (!/[A-Z]/.test(password)) errors.push('Falta mayúscula (A-Z)');
    if (!/\d/.test(password)) errors.push('Falta número (0-9)');
    if (!/[!@#$%^&*(),.?":{}|<>-]/.test(password)) errors.push('Falta carácter especial (!@#$%)');

    return errors.join(', ');
  }
}
