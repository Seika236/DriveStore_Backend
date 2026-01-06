import { Injectable } from '@nestjs/common';
import { ArticleCommentsRepository } from '../repositories/articleMessages/article-comments.repository';
import { CreateArticleCommentsDto } from '../repositories/articleMessages/DTO/create-article-comments.dto';
import { ArticleCommentsEntity } from '../entities/article-comments.entity';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ArticleCommentsService implements ArticleCommentsRepository {
  constructor(private prismaService: PrismaService) {}

  async createComment(
    createArticleMessageDto: CreateArticleCommentsDto,
  ): Promise<ArticleCommentsEntity> {
    return this.prismaService.articleComments.create({
      data: createArticleMessageDto,
    });
  }

  async getAllCommentsByArticleId(
    articleId: number,
  ): Promise<ArticleCommentsEntity[]> {
    return this.prismaService.articleComments.findMany({
      where: { articleId, parentId: null },
      include: { children: true },
    });
  }

  async deleteComment(commentId: number): Promise<void> {
    await this.prismaService.articleComments.delete({
      where: { id: commentId },
    });
  }
}
