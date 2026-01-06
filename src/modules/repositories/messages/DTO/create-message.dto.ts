import {
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateMessageDto {
  @IsNumber({}, { message: 'roomId должен быть числом' })
  readonly roomId: number;

  @IsNumber({}, { message: 'authorId должен быть числом' })
  readonly authorId: number;

  @IsString({ message: 'Сообщение должно быть строкой' })
  @IsNotEmpty({ message: 'Сообщение не может быть пустым' })
  @MinLength(1, { message: 'Минимальная длина сообщения — 1 символ' })
  readonly message: string;
}
