import { Module } from '@nestjs/common';
import { SurveyService } from './survey.service';
import { QuestionModule } from '../question/question.module';

@Module({
  imports: [QuestionModule],
  providers: [SurveyService],
  exports: [SurveyService],
})
export class SurveyModule {}
