import { IsNumber, IsOptional, Min } from 'class-validator';

export class UpdateListingDto {
  @IsNumber({}, { message: 'ID должен быть числом' })
  readonly id: number;

  @IsOptional()
  @IsNumber({}, { message: 'categoryId должен быть числом' })
  categoryId?: number;

  @IsOptional()
  @IsNumber({}, { message: 'typeId должен быть числом' })
  typeId?: number;

  @IsOptional()
  @IsNumber({}, { message: 'brandId должен быть числом' })
  brandId?: number;

  @IsOptional()
  @IsNumber({}, { message: 'Просмотры должны быть числом' })
  @Min(0)
  views?: number;
}
