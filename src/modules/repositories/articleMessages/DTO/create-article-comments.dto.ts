import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateArticleCommentsDto {
  @IsNumber({}, { message: 'userId должен быть числом' })
  readonly userId: number;

  @IsNumber({}, { message: 'articleId должен быть числом' })
  readonly articleId: number;

  @IsString({ message: 'Комментарий должен быть строкой' })
  @MinLength(1, { message: 'Комментарий не может быть пустым' })
  @MaxLength(1000, {
    message: 'Комментарий слишком длинный (макс. 1000 символов)',
  })
  readonly comment: string;

  @IsOptional()
  @IsNumber({}, { message: 'parentId должен быть числом' })
  readonly parentId?: number;
}
