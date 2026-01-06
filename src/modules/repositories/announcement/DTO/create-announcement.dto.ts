import { CreatePropertyDto } from '../../property/DTO/create-property.dto';
import { Transform, Type } from 'class-transformer';
import { IsNumber, IsString } from 'class-validator';

export class CreateAnnouncementDto {
  @Type(() => Number)
  @IsNumber()
  readonly userId: number;

  @IsString()
  readonly name: string;

  @Transform(({ value }) => {
    return JSON.parse(value);
  })
  readonly properties: CreatePropertyDto[];

  @IsString()
  readonly type: string;

  @Type(() => Number)
  @IsNumber()
  readonly price: number;

  @IsString()
  readonly brand: string;

  @IsString()
  readonly telephone: string;

  @IsString()
  readonly city: string;

  @IsString()
  readonly category: string;

  @IsString()
  readonly description?: string;
}
