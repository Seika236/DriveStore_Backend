import { IsNumber, IsString } from 'class-validator';

export class UpdateBrandDto {
  @IsNumber({}, { each: true, message: 'Каждый ID brand должен быть числом' })
  id: number;

  @IsString({ message: 'Имя бренда должен быть строкой' })
  name: string;
}
