import { Body, Controller, Delete, Get, Param, Post, Query, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { CreateArticleDto } from '../repositories/articles/DTO/create-article.dto';
import { ArticlesService } from './articles.service';
import { AnyFilesInterceptor } from '@nestjs/platform-express';

@Controller('articles')
export class ArticlesController {
  constructor(private articlesService: ArticlesService) {}

  @Get('/:id')
  async getArticleById(@Param('id') id: string) {
    return await this.articlesService.getArticlesById(+id);
  }

  @Get()
  async getAllArticles(@Query() query: { limit: string; cursor: number }) {
    const { limit, cursor } = query;
    return this.articlesService.getAllArticles(+limit, +cursor);
  }

  @Get('all/:profileId')
  async getAllArticlesByProfileId(
    @Param('profileId') profileId: string,
    @Query() query: { limit: string; cursor: number },
  ) {
    const { limit, cursor } = query;
    return this.articlesService.getAllArticlesByProfileId(
      +profileId,
      +limit,
      +cursor,
    );
  }

  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async createArticle(
    @Body() createArticleDto: CreateArticleDto,
    @UploadedFiles() images: Array<Express.Multer.File> | undefined,
  ) {
    return this.articlesService.createArticle(createArticleDto, images);
  }

  @Delete('/:id')
  async deleteArticle(@Param() params: { id: string }) {
    return this.articlesService.deleteArticle(+params.id);
  }
}
