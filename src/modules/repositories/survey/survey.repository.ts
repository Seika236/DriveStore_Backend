import { CreateSurveyDto } from './DTO/create-survey.dto';
import { SurveyEntity } from '../../entities/survey.entity';

export interface SurveyRepository {
  createSurvey(createSurveyDto: CreateSurveyDto): Promise<SurveyEntity>;
  setSurveyTotal(id: number): Promise<SurveyEntity>;
}
