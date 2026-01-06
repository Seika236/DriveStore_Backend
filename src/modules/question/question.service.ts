import { Injectable } from '@nestjs/common';
import { QuestionRepository } from '../repositories/question/question.repository';
import { CreateQuestionDto } from '../repositories/question/DTO/create-question.dto';
import { QuestionsEntity } from '../entities/questions.entity';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class QuestionService implements QuestionRepository {
  constructor(private prismaService: PrismaService) {}

  async getAllQuestionBySurveyId(surveyId: number): Promise<QuestionsEntity[]> {
    return this.prismaService.questions.findMany({ where: { surveyId } });
  }

  async createQuestions(
    createQuestionDto: CreateQuestionDto,
  ): Promise<QuestionsEntity[]> {
    const createQueue: Promise<QuestionsEntity>[] =
      createQuestionDto.questions.map((question) => {
        return new Promise(async (resolve, reject) => {
          try {
            const queston = await this.prismaService.questions.create({
              data: {
                name: question.title,
                surveyId: createQuestionDto.surveyId,
              },
            });
            resolve(queston);
          } catch (e) {
            reject(e);
          }
        });
      });

    return await Promise.all(createQueue);
  }
}
