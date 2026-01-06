import { CreateSurveyDto } from '../../survey/DTO/create-survey.dto';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePostDto {
  @Type(() => Number)
  @IsNumber()
  readonly profileId: number;

  @IsNotEmpty({ message: 'поле не может быть пустым' })
  @IsString({ message: 'поле должно быть строкой' })
  readonly title: string;

  @IsNotEmpty({ message: 'поле не может быть пустым' })
  @IsString({ message: 'поле должно быть строкой' })
  readonly description: string;

  @IsNotEmpty({ message: 'поле не может быть пустым' })
  @IsString({ message: 'поле должно быть строкой' })
  readonly header: string;

  @IsNotEmpty({ message: 'поле не может быть пустым' })
  @IsString({ message: 'поле должно быть строкой' })
  readonly transport: string;

  @IsString({ message: 'поле должно быть строкой' })
  readonly isPublic: string;

  @Transform(({ value }) => {
    return JSON.parse(value);
  })
  readonly survey?: CreateSurveyDto;
}
