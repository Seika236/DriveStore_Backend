import { Injectable } from '@nestjs/common';
import { UserQuestionsRepository } from '../repositories/userQuestions/user-questions.repository';
import { CreateUserQuestionDto } from '../repositories/userQuestions/DTO/create-user-question.dto';
import { UserQuestionsEntity } from '../entities/user-questions.entity';
import { PrismaService } from '../prisma/prisma.service';
import { SurveyService } from '../survey/survey.service';

@Injectable()
export class UserQuestionsService implements UserQuestionsRepository {
  constructor(
    private prismaService: PrismaService,
    private surveyService: SurveyService,
  ) {}

  async createUserQuestion(
    createUserQuestionDto: CreateUserQuestionDto,
  ): Promise<UserQuestionsEntity> {
    const createdUserQuestion = await this.prismaService.userQuestions.create({
      data: createUserQuestionDto,
    });

    await this.surveyService.setSurveyTotal(
      createUserQuestionDto.questionSurveyId,
    );

    return createdUserQuestion;
  }

  async getUserQuestionById(
    questionSurveyId: number,
    userId: number,
  ): Promise<UserQuestionsEntity | null> {
    return this.prismaService.userQuestions.findFirst({
      where: { questionSurveyId, userId },
    });
  }
}
