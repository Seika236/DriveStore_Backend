import { IsString } from 'class-validator';

export class CreateBrandDto {
  @IsString({ message: 'Имя должен быть строкой' })
  name: string;
}
