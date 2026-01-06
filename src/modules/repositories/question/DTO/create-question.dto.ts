import { IsArray, IsNumber } from 'class-validator';

export interface QuestionType {
  title: string;
}

export class CreateQuestionDto {
  @IsNumber({}, { message: 'surveyId должен быть числом' })
  readonly surveyId: number;

  @IsArray({ message: 'questions должен быть массивом' })
  questions: QuestionType[];
}
