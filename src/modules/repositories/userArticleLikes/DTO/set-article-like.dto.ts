import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class SetArticleLikeDto {
  @IsNumber({}, { message: 'userId должен быть числом' })
  @IsPositive({ message: 'userId должен быть положительным числом' })
  @IsNotEmpty({ message: 'userId обязателен' })
  readonly userId: number;

  @IsNumber({}, { message: 'articleId должен быть числом' })
  @IsPositive({ message: 'articleId должен быть положительным числом' })
  @IsNotEmpty({ message: 'articleId обязателен' })
  readonly articleId: number;
}
