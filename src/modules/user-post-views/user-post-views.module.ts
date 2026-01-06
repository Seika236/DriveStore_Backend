import { Module } from '@nestjs/common';
import { UserPostViewsController } from './user-post-views.controller';
import { UserPostViewsService } from './user-post-views.service';

@Module({
  controllers: [UserPostViewsController],
  providers: [UserPostViewsService]
})
export class UserPostViewsModule {}
