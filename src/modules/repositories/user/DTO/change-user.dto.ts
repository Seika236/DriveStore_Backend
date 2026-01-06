import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class ChangeUserDto {
  @IsNumber({}, { message: 'id должен быть числом' })
  readonly id: number;

  @IsEmail({}, { message: 'Некорректный формат email' })
  @IsOptional()
  readonly email: string;

  @IsString({ message: 'Никнейм должен быть строкой' })
  @IsNotEmpty({ message: 'Никнейм не может быть пустым' })
  @MaxLength(30)
  readonly nickname: string;

  @IsString({ message: 'Имя должно быть строкой' })
  @IsNotEmpty({ message: 'Имя не может быть пустым' })
  @MaxLength(50)
  readonly name: string;

  @IsString()
  @IsOptional()
  readonly city: string;

  @IsString({ message: 'Возраст должен быть строкой' })
  @IsOptional()
  readonly age: string;

  @IsString({ message: 'О себе должно быть строкой' })
  @IsOptional()
  @MaxLength(500, { message: 'Описание слишком длинное (макс. 500 символов)' })
  readonly about: string;
}
