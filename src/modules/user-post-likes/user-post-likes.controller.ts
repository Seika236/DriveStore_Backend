import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { UserPostLikesService } from './user-post-likes.service';
import { SetPostLikeDto } from '../repositories/userPostLikes/DTO/set-post-like.dto';

@Controller('user-post-likes')
export class UserPostLikesController {
  constructor(private userPostLikesService: UserPostLikesService) {}

  @Get('/:userId/:postId')
  async checkLike(
    @Param('userId') userId: string,
    @Param('postId') postId: string,
  ) {
    return await this.userPostLikesService.checkLike(+userId, +postId);
  }

  @Delete('/:userId/:postId')
  async removeLike(
    @Param('userId') userId: string,
    @Param('postId') postId: string,
  ) {
    return await this.userPostLikesService.removeLike(+userId, +postId);
  }

  @Post()
  async setLike(@Body() setPostLikeDto: SetPostLikeDto) {
    return await this.userPostLikesService.setLike(setPostLikeDto);
  }
}
