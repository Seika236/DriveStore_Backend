import { IsNumber, IsString } from 'class-validator';

export class CreateFavoriteDto {
  @IsNumber({}, { each: true, message: 'Каждый ID юзера должен быть числом' })
  readonly userId: number;

  @IsNumber({}, { each: true, message: 'Каждый ID поста должен быть числом' })
  readonly listingId: number;
}
