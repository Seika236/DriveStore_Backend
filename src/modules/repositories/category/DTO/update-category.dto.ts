import { IsNumber, IsString } from 'class-validator';

export class UpdateCategoryDto {
  @IsNumber(
    {},
    { each: true, message: 'Каждый ID категории должен быть числом' },
  )
  id: number;

  @IsString({ message: 'Имя категории должно быть строкой' })
  name: string;
}
