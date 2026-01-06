import { Injectable } from '@nestjs/common';
import { PostCommentsRepository } from '../repositories/postComments/post-comments.repository';
import { PostCommentsEntity } from '../entities/post-comments.entity';
import { CreatePostCommentsDto } from '../repositories/articleMessages/DTO/create-post-comments.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PostCommentsService implements PostCommentsRepository {
  constructor(private prismaService: PrismaService) {}

  async getAllCommentsByPostId(postId: number): Promise<PostCommentsEntity[]> {
    return this.prismaService.postComments.findMany({
      where: { postId, parentId: null },
      include: { children: true },
    });
  }

  async createComment(
    createPostCommentDto: CreatePostCommentsDto,
  ): Promise<PostCommentsEntity> {
    return this.prismaService.postComments.create({
      data: createPostCommentDto,
    });
  }

  async deleteComment(commentId: number): Promise<void> {
    await this.prismaService.postComments.delete({ where: { id: commentId } });
  }
}
