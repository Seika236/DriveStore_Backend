import { IsNumber, IsOptional, IsPositive, IsString, MaxLength, MinLength } from 'class-validator';

export class UpdateTypeDto {
  @IsNumber({}, { message: 'id должен быть числом' })
  @IsPositive({ message: 'id должен быть положительным' })
  readonly id: number;

  @IsOptional()
  @IsString({ message: 'Название должно быть строкой' })
  @MinLength(2, { message: 'Название слишком короткое' })
  @MaxLength(40, { message: 'Название слишком длинное' })
  readonly name?: string;

  @IsOptional()
  @IsNumber({}, { message: 'categoryId должен быть числом' })
  @IsPositive({ message: 'categoryId должен быть положительным' })
  readonly categoryId?: number;
}
