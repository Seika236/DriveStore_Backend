import { Body, Controller, Delete, Get, Param, Post, Query, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from '../repositories/posts/DTO/create-post.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Get('/:id')
  async getPostById(@Param('id') id: string) {
    return await this.postsService.getPostById(+id);
  }

  @Get('all/:profileId')
  async getAllPostsByProfileId(
    @Param('profileId') profileId: string,
    @Query() query: { limit: string; cursor: number },
  ) {
    const { limit, cursor } = query;
    return this.postsService.getAllPostsByProfileId(
      +profileId,
      +limit,
      +cursor,
    );
  }

  @Get()
  async getAllPosts(@Query() query: { limit: string; cursor: number }) {
    const { limit, cursor } = query;
    return this.postsService.getAllPosts(+limit, +cursor);
  }

  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async createPost(
    @Body() createPostDto: CreatePostDto,
    @UploadedFiles() images: Array<Express.Multer.File> | undefined,
  ) {
    return await this.postsService.createPost(createPostDto, images);
  }

  @Delete('/:id')
  async deletePost(@Param() params: { id: string }) {
    return this.postsService.deletePost(+params.id);
  }
}
