import { Controller, Get, Param } from '@nestjs/common';
import { QuestionService } from './question.service';

@Controller('question')
export class QuestionController {
  constructor(private qustionService: QuestionService) {}

  @Get('/:surveyId')
  async getAllQuestionBySurveyId(@Param('surveyId') surveyId: string) {
    return this.qustionService.getAllQuestionBySurveyId(+surveyId);
  }
}
