import { IsString } from 'class-validator';

export class CreateCategoryDto {
  @IsString({ message: 'Имя категории должно быть строкой' })
  name: string;
}
