import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { PostCommentsService } from './post-comments.service';
import { CreatePostCommentsDto } from '../repositories/articleMessages/DTO/create-post-comments.dto';

@Controller('post-comments')
export class PostCommentsController {
  constructor(private postCommentsService: PostCommentsService) {}

  @Post()
  async createComment(@Body() createPostCommentsDto: CreatePostCommentsDto) {
    return this.postCommentsService.createComment(createPostCommentsDto);
  }

  @Get('/:postId')
  async getAllCommentByPostId(@Param('postId') postId: string) {
    return this.postCommentsService.getAllCommentsByPostId(+postId);
  }

  @Delete('/:commentId')
  async deleteComment(@Param('commentId') commentId: string) {
    return this.postCommentsService.deleteComment(+commentId);
  }
}
