import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserArticleViewsService } from './user-article-views.service';
import { SetArticleViewDto } from '../repositories/userArticleViews/DTO/set-article-view.dto';

@Controller('user-article-views')
export class UserArticleViewsController {
  constructor(private userArticleViewsService: UserArticleViewsService) {}

  @Get('/:userId/:articleId')
  async checkView(
    @Param('userId') userId: string,
    @Param('articleId') articleId: string,
  ) {
    return await this.userArticleViewsService.checkView(+userId, +articleId);
  }

  @Post()
  async setView(@Body() setArticleViewDto: SetArticleViewDto) {
    return await this.userArticleViewsService.setView(setArticleViewDto);
  }
}
