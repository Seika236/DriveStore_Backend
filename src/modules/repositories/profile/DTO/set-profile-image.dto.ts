import { Type } from 'class-transformer';
import { IsNumber } from 'class-validator';

export class SetProfileImageDto {
  @Type(() => Number)
  @IsNumber({}, { message: 'поле [id] должно числом' })
  id: number;
}
