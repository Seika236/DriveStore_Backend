import { CreateQuestionDto } from './DTO/create-question.dto';
import { QuestionsEntity } from '../../entities/questions.entity';

export interface QuestionRepository {
  createQuestions(
    createQuestionDto: CreateQuestionDto,
  ): Promise<QuestionsEntity[]>;
  getAllQuestionBySurveyId(surveyId: number): Promise<QuestionsEntity[]>;
}
