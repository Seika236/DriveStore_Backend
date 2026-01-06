import {
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreatePropertyDto {
  @IsNumber({}, { message: 'listingId должен быть числом' })
  readonly listingId: number;

  @IsString({ message: 'Заголовок должен быть строкой' })
  @IsNotEmpty({ message: 'Заголовок не может быть пустым' })
  @MinLength(5, { message: 'Заголовок слишком короткий (минимум 5 символов)' })
  @MaxLength(25, {
    message: 'Заголовок слишком длинный (максимум 100 символов)',
  })
  readonly title: string;

  @IsString({ message: 'Описание должно быть строкой' })
  @IsNotEmpty({ message: 'Описание не может быть пустым' })
  @MinLength(3, {
    message: 'Описание должно быть более подробным (минимум 20 символов)',
  })
  @MaxLength(3000, {
    message: 'Описание слишком длинное (максимум 3000 символов)',
  })
  readonly description: string;
}
