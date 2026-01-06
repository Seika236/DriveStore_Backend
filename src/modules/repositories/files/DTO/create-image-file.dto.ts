import { IsArray, IsOptional } from 'class-validator';

export class CreateImageFileDto {
  @IsArray({ message: 'Поле images должно быть массивом' })
  @IsOptional()
  readonly images: File[];
}
