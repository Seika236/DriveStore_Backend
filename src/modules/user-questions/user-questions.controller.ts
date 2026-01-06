import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserQuestionsService } from './user-questions.service';
import { CreateUserQuestionDto } from '../repositories/userQuestions/DTO/create-user-question.dto';

@Controller('user-questions')
export class UserQuestionsController {
  constructor(private readonly userQuestionsService: UserQuestionsService) {}

  @Post()
  async createUserQuestion(
    @Body() createUserQuestionDto: CreateUserQuestionDto,
  ) {
    console.log(createUserQuestionDto);
    return this.userQuestionsService.createUserQuestion(createUserQuestionDto);
  }

  @Get('/:userId/:questionSurveyId')
  async getUserQuestionById(
    @Param('questionSurveyId') questionSurveyId: string,
    @Param('userId') userId: string,
  ) {
    return await this.userQuestionsService.getUserQuestionById(
      +questionSurveyId,
      +userId,
    );
  }
}
