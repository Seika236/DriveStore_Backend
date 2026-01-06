import { Module } from '@nestjs/common';
import { UserQuestionsController } from './user-questions.controller';
import { UserQuestionsService } from './user-questions.service';
import { SurveyModule } from '../survey/survey.module';

@Module({
  controllers: [UserQuestionsController],
  providers: [UserQuestionsService],
  imports: [SurveyModule],
})
export class UserQuestionsModule {}
