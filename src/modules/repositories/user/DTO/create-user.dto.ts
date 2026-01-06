import {
  ArrayNotEmpty,
  IsArray,
  IsEmail,
  IsNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsEmail({}, { message: 'Некорректный формат email' })
  readonly email: string;

  @IsString({ message: 'Пароль должен быть строкой' })
  @MinLength(4, { message: 'Пароль должен быть не менее 8 символов' })
  @MaxLength(32, { message: 'Пароль слишком длинный' })
  readonly password: string;

  @IsArray({ message: 'rolesId должен быть массивом' })
  @ArrayNotEmpty({ message: 'Нужно указать хотя бы одну роль' })
  @IsNumber(
    {},
    { each: true, message: 'Каждый элемент rolesId должен быть числом' },
  )
  readonly rolesId: number[];
}
