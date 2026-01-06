import { Module } from '@nestjs/common';
import { UserArticleLikesController } from './user-article-likes.controller';
import { UserArticleLikesService } from './user-article-likes.service';
import { ArticlesModule } from '../articles/articles.module';

@Module({
  controllers: [UserArticleLikesController],
  providers: [UserArticleLikesService],
  imports: [ArticlesModule],
})
export class UserArticleLikesModule {}
