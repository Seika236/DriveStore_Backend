import { CreatePropertyDto } from '../../property/DTO/create-property.dto';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateListingDto {
  @IsString()
  @IsNotEmpty({ message: 'Название обязательно' })
  readonly name: string;

  @IsNumber({}, { message: 'categoryId должен быть числом' })
  readonly categoryId: number;

  @IsNumber({}, { message: 'typeId должен быть числом' })
  readonly typeId: number;

  @IsNumber({}, { message: 'brandId должен быть числом' })
  readonly brandId: number;

  @IsNumber({}, { message: 'Цена должна быть числом' })
  @Min(0, { message: 'Цена не может быть отрицательной' })
  readonly price: number;

  @IsString()
  readonly telephone: string;

  @IsString()
  @IsNotEmpty({ message: 'Укажите город' })
  readonly city: string;

  @IsArray()
  readonly properties: CreatePropertyDto[];

  @IsOptional()
  @IsString()
  readonly description?: string;
}
