import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class CreateRoomDto {
  @IsNumber({}, { message: 'listingId должен быть числом' })
  @IsPositive({ message: 'listingId должен быть положительным числом' })
  @IsNotEmpty({ message: 'listingId обязателен' })
  readonly listingId: number;

  @IsNumber({}, { message: 'buyerId должен быть числом' })
  @IsPositive({ message: 'buyerId должен быть положительным числом' })
  @IsNotEmpty({ message: 'buyerId обязателен' })
  readonly buyerId: number;
}
