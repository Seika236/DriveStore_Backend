import { CreateUserQuestionDto } from './DTO/create-user-question.dto';
import { UserQuestionsEntity } from '../../entities/user-questions.entity';

export interface UserQuestionsRepository {
  createUserQuestion(
    createUserQuestionDto: CreateUserQuestionDto,
  ): Promise<UserQuestionsEntity>;
  getUserQuestionById(
    questionsurveyId: number,
    userId: number,
  ): Promise<UserQuestionsEntity | null>;
}
