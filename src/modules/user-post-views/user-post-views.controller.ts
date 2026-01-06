import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserPostViewsService } from './user-post-views.service';
import { SetPostViewDto } from '../repositories/userPostViews/DTO/set-post-view.dto';

@Controller('user-post-views')
export class UserPostViewsController {
  constructor(private userPostViewsService: UserPostViewsService) {}

  @Get('/:userId/:postId')
  async checkView(
    @Param('userId') userId: string,
    @Param('postId') postId: string,
  ) {
    return await this.userPostViewsService.checkView(+userId, +postId);
  }

  @Post()
  async setView(@Body() setPostViewDto: SetPostViewDto) {
    return await this.userPostViewsService.setView(setPostViewDto);
  }
}
