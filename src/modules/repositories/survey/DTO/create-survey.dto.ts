import { QuestionType } from '../../question/DTO/create-question.dto';
import {
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateSurveyDto {
  @IsString({ message: 'Заголовок опроса должен быть строкой' })
  @IsNotEmpty({ message: 'Заголовок не может быть пустым' })
  @MinLength(3, { message: 'Заголовок слишком короткий' })
  @MaxLength(255)
  readonly title: string;

  @IsArray({ message: 'Поле questions должно быть массивом' })
  readonly questions: QuestionType[];
}
