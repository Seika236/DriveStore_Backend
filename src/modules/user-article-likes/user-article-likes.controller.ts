import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UserArticleLikesService } from './user-article-likes.service';
import { SetArticleLikeDto } from '../repositories/userArticleLikes/DTO/set-article-like.dto';

@Controller('user-article-likes')
export class UserArticleLikesController {
  constructor(private userArticleLikesService: UserArticleLikesService) {}

  @Get('/:userId/:articleId')
  async checkLike(
    @Param('userId') userId: string,
    @Param('articleId') articleId: string,
  ) {
    return await this.userArticleLikesService.checkLike(+userId, +articleId);
  }

  @Delete('/:userId/:articleId')
  async removeLike(
    @Param('userId') userId: string,
    @Param('articleId') articleId: string,
  ) {
    return await this.userArticleLikesService.removeLike(+userId, +articleId);
  }

  @Post()
  async setLike(@Body() setArticleLikeDto: SetArticleLikeDto) {
    return await this.userArticleLikesService.setLike(setArticleLikeDto);
  }
}
