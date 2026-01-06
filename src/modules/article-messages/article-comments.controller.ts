import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ArticleCommentsService } from './article-comments.service';
import { CreateArticleCommentsDto } from '../repositories/articleMessages/DTO/create-article-comments.dto';

@Controller('article-messages')
export class ArticleCommentsController {
  constructor(private articleCommentsService: ArticleCommentsService) {}

  @Post()
  async createComment(
    @Body() createArticleCommentsDto: CreateArticleCommentsDto,
  ) {
    return this.articleCommentsService.createComment(createArticleCommentsDto);
  }

  @Get('/:articleId')
  async getAllCommentByArticleId(@Param('articleId') articleId: string) {
    return this.articleCommentsService.getAllCommentsByArticleId(+articleId);
  }

  @Delete('/:commentId')
  async deleteComment(@Param('commentId') commentId: string) {
    return this.articleCommentsService.deleteComment(+commentId);
  }
}
