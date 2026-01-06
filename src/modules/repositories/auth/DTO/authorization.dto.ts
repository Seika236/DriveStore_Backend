import { IsArray, IsEmail, IsNumber, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class AuthorizationDto {
  @IsEmail({}, { message: 'Некорректный формат почты' })
  readonly email: string;

  @IsString({ message: 'Пароль должен быть строкой' })
  @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
  @MaxLength(32, { message: 'Пароль слишком длинный' })
  readonly password: string;

  @IsOptional()
  @IsArray({ message: 'rolesId должен быть массивом' })
  @IsNumber({}, { each: true, message: 'Каждый ID роли должен быть числом' })
  readonly rolesId?: number[];
}
