import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserArticleLikesRepository } from '../repositories/userArticleLikes/user-article-likes.repository';
import { PrismaService } from '../prisma/prisma.service';
import { SetArticleLikeDto } from '../repositories/userArticleLikes/DTO/set-article-like.dto';
import { UserArticleLikesEntity } from '../entities/user-article-likes.entity';

@Injectable()
export class UserArticleLikesService implements UserArticleLikesRepository {
  constructor(private prismaService: PrismaService) {}

  async checkLike(userId: number, articleId: number): Promise<boolean> {
    const articleLike = await this.prismaService.userArticleLikes.findUnique({
      where: { userId_articleId: { userId, articleId } },
    });

    if (articleLike) {
      return true;
    }

    return false;
  }

  async removeLike(userId: number, articleId: number): Promise<void> {
    try {
      const deletedArticle = await this.prismaService.userArticleLikes.delete({
        where: { userId_articleId: { userId, articleId } },
        include: { article: true },
      });

      await this.prismaService.articles.update({
        where: { id: deletedArticle.articleId },
        data: { totalLikes: deletedArticle.article.totalLikes - 1 },
      });
    } catch (e) {
      console.log(e);
      throw new HttpException(
        'сервис временно недоступен повторите попытку позже',
        HttpStatus.FORBIDDEN,
      );
    }
  }

  async setLike(
    setArticleLikeDto: SetArticleLikeDto,
  ): Promise<UserArticleLikesEntity | void> {
    try {
      const userArticleLikesObj =
        await this.prismaService.userArticleLikes.create({
          data: setArticleLikeDto,
          include: { article: true },
        });

      await this.prismaService.articles.update({
        where: { id: setArticleLikeDto.articleId },
        data: { totalLikes: userArticleLikesObj.article.totalLikes + 1 },
      });
      return userArticleLikesObj;
    } catch (e) {
      console.log(e);
      throw new HttpException(
        'сервис временно недоступен повторите попытку позже',
        HttpStatus.FORBIDDEN,
      );
    }
  }
}
