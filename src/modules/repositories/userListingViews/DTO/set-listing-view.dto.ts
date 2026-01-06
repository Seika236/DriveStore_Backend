import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class SetListingViewDto {
  @IsNumber({}, { message: 'userId должен быть числом' })
  @IsPositive({ message: 'userId должен быть положительным числом' })
  @IsNotEmpty({ message: 'userId обязателен' })
  readonly userId: number;

  @IsNumber({}, { message: 'listingId должен быть числом' })
  @IsPositive({ message: 'listingId должен быть положительным числом' })
  @IsNotEmpty({ message: 'listingId обязателен' })
  readonly listingId: number;
}
