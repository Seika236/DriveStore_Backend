import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateTypeDto {
  @IsString({ message: 'Название типа должно быть строкой' })
  @IsNotEmpty({ message: 'Название не может быть пустым' })
  @MinLength(2, { message: 'Название слишком короткое' })
  @MaxLength(40, { message: 'Название слишком длинное' })
  readonly name: string;

  @IsNumber({}, { message: 'categoryId должен быть числом' })
  @IsPositive({ message: 'ID категории должен быть положительным числом' })
  readonly categoryId: number;
}
