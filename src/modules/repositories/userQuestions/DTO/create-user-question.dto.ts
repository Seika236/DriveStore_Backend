import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateUserQuestionDto {
  @IsNumber({}, { message: 'questionSurveyId должен быть числом' })
  @IsPositive({ message: 'ID вопроса должен быть положительным числом' })
  readonly questionSurveyId: number;

  @IsNumber({}, { message: 'userId должен быть числом' })
  @IsPositive({ message: 'userId должен быть положительным числом' })
  readonly userId: number;

  @IsString({ message: 'Текст ответа должен быть строкой' })
  @IsNotEmpty({ message: 'Ответ не может быть пустым' })
  @MaxLength(500, { message: 'Ответ слишком длинный (макс. 500 символов)' })
  readonly questionName: string;
}
