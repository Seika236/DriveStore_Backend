import { Module } from '@nestjs/common';
import { UserArticleViewsController } from './user-article-views.controller';
import { UserArticleViewsService } from './user-article-views.service';

@Module({
  controllers: [UserArticleViewsController],
  providers: [UserArticleViewsService]
})
export class UserArticleViewsModule {}
