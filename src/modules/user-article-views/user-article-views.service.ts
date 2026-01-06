import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserArticleViewsRepository } from '../repositories/userArticleViews/user-article-views.repository';
import { PrismaService } from '../prisma/prisma.service';
import { SetArticleViewDto } from '../repositories/userArticleViews/DTO/set-article-view.dto';
import { UserArticleViewsEntity } from '../entities/user-article-views.entity';

@Injectable()
export class UserArticleViewsService implements UserArticleViewsRepository {
  constructor(private prismaService: PrismaService) {}

  async checkView(userId: number, articleId: number): Promise<boolean> {
    const articleView = await this.prismaService.userArticleViews.findUnique({
      where: { userId_articleId: { userId, articleId } },
    });
    if (articleView) {
      return true;
    }
    return false;
  }

  async setView(
    setArticleViewDto: SetArticleViewDto,
  ): Promise<UserArticleViewsEntity | void> {
    try {
      const setViewObj = await this.prismaService.userArticleViews.create({
        data: setArticleViewDto,
        include: { article: true },
      });

      await this.prismaService.articles.update({
        where: { id: setViewObj.articleId },
        data: {
          totalViews: setViewObj.article.totalViews + 1,
        },
      });

      return setViewObj;
    } catch (e) {
      console.log(e);
      throw new HttpException(
        'сервис временно недоступен повторите попытку позже',
        HttpStatus.FORBIDDEN,
      );
    }
  }
}
