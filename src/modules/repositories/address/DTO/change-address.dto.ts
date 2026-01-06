import { IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class ChangeAddressDto {
  @IsNumber({}, { message: 'addressId должен быть числом' })
  @IsOptional()
  readonly addressId?: number;

  @IsString({ message: 'Город должен быть строкой' })
  @IsNotEmpty({ message: 'Город не может быть пустым' })
  @MaxLength(100, { message: 'Название города слишком длинное' })
  readonly city: string;
}
