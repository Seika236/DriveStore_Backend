import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateAddressDto {
  @IsNumber({}, { message: 'userId должен быть числом' })
  readonly userId: number;

  @IsOptional()
  @IsString({ message: 'Город должен быть строкой' })
  @MaxLength(100)
  readonly city?: string | null = null;
}
