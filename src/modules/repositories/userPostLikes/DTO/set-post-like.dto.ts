import { IsNotEmpty, IsNumber, IsPositive } from 'class-validator';

export class SetPostLikeDto {
  @IsNumber({}, { message: 'userId должен быть числом' })
  @IsPositive({ message: 'userId должен быть положительным числом' })
  @IsNotEmpty({ message: 'userId не может быть пустым' })
  readonly userId: number;

  @IsNumber({}, { message: 'postId должен быть числом' })
  @IsPositive({ message: 'postId должен быть положительным числом' })
  @IsNotEmpty({ message: 'postId не может быть пустым' })
  readonly postId: number;
}
