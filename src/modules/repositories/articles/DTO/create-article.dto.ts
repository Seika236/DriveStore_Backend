import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { HttpException, HttpStatus } from '@nestjs/common';

export class CreateArticleDto {
  @Type(() => Number)
  @IsNumber({}, { message: 'поле profileId должно быть числом' })
  readonly profileId: number;

  @IsNotEmpty({ message: 'поле title не может быть пустым' })
  @IsString({ message: 'поле title должно быть строкой' })
  readonly title: string;

  @IsNotEmpty({ message: 'поле description не может быть пустым' })
  @IsString({ message: 'поле description должно быть строкой' })
  readonly description: string;

  @IsNotEmpty({ message: 'поле header не может быть пустым' })
  @IsString({ message: 'поле header должно быть строкой' })
  readonly header: string;

  @IsNotEmpty({ message: 'поле message не может быть пустым' })
  @IsString({ message: 'поле message должно быть строкой' })
  readonly transport: string;

  @IsString({ message: 'поле message должно быть строкой' })
  readonly isPublic: string;

  @Transform(({ value }) => {
    if (value === 'null') {
      return null;
    }

    if (isNaN(value)) {
      throw new HttpException(
        'поле millage должно быть числом',
        HttpStatus.BAD_REQUEST,
      );
    } else {
      return Number(value);
    }
  })
  @IsOptional()
  @IsNumber()
  readonly mileage: number | null;

  @Transform(({ value }) => {
    if (value === 'null') {
      return null;
    }

    if (isNaN(value)) {
      throw new HttpException(
        'поле spent должно быть числом',
        HttpStatus.BAD_REQUEST,
      );
    } else {
      return Number(value);
    }
  })
  @IsOptional()
  @IsNumber()
  readonly spent: number | null;
}
