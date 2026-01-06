import { Module } from '@nestjs/common';
import { UserPostLikesController } from './user-post-likes.controller';
import { UserPostLikesService } from './user-post-likes.service';

@Module({
  controllers: [UserPostLikesController],
  providers: [UserPostLikesService]
})
export class UserPostLikesModule {}
