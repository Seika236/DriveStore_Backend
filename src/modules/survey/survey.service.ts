import { Injectable, NotFoundException } from '@nestjs/common';
import { SurveyRepository } from '../repositories/survey/survey.repository';
import { CreateSurveyDto } from '../repositories/survey/DTO/create-survey.dto';
import { SurveyEntity } from '../entities/survey.entity';
import { PrismaService } from '../prisma/prisma.service';
import { QuestionService } from '../question/question.service';

@Injectable()
export class SurveyService implements SurveyRepository {
  constructor(
    private prismaService: PrismaService,
    private questionService: QuestionService,
  ) {}

  async createSurvey(createSurveyDto: CreateSurveyDto): Promise<SurveyEntity> {
    const survey = await this.prismaService.survey.create({
      data: { title: createSurveyDto.title },
    });

    await this.questionService.createQuestions({
      surveyId: survey.id,
      questions: createSurveyDto.questions,
    });

    return survey;
  }

  async setSurveyTotal(id: number): Promise<SurveyEntity> {
    const survey = await this.prismaService.survey.findFirst({ where: { id } });
    if (!survey) {
      throw new NotFoundException('не удалось найти survey');
    }

    return this.prismaService.survey.update({
      where: { id },
      data: { total: survey.total + 1 },
    });
  }
}
