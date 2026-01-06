import { IsNumber } from 'class-validator';

export class CreatePostCommentsDto {
  @IsNumber()
  readonly userId: number;
  @IsNumber()
  readonly postId: number;
  readonly comment: string;
  @IsNumber()
  readonly parentId?: number;
}
