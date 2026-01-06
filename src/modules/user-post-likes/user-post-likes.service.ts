import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserPostLikesRepository } from '../repositories/userPostLikes/user-post-likes.repository';
import { SetPostLikeDto } from '../repositories/userPostLikes/DTO/set-post-like.dto';
import { UserPostLikesEntity } from '../entities/user-post-likes.entity';

@Injectable()
export class UserPostLikesService implements UserPostLikesRepository {
  constructor(private prismaService: PrismaService) {}

  async checkLike(userId: number, postId: number): Promise<boolean> {
    const postLike = await this.prismaService.userPostLikes.findUnique({
      where: { userId_postId: { userId, postId } },
    });

    if (postLike) {
      return true;
    }

    return false;
  }

  async removeLike(userId: number, postId: number): Promise<void> {
    try {
      const deletedPost = await this.prismaService.userPostLikes.delete({
        where: { userId_postId: { userId, postId } },
        include: { post: true },
      });

      await this.prismaService.posts.update({
        where: { id: deletedPost.postId },
        data: { totalLikes: deletedPost.post.totalLikes - 1 },
      });
    } catch (e) {
      console.log(e);
      throw new HttpException(
        'сервис временно недоступен повторите попытку позже',
        HttpStatus.FORBIDDEN,
      );
    }
  }

  async setLike(
    setPostLikeDto: SetPostLikeDto,
  ): Promise<UserPostLikesEntity | void> {
    try {
      const userPostLikesObj = await this.prismaService.userPostLikes.create({
        data: setPostLikeDto,
        include: {
          post: true,
        },
      });

      await this.prismaService.posts.update({
        where: { id: setPostLikeDto.postId },
        data: { totalLikes: userPostLikesObj.post.totalLikes + 1 },
      });

      return userPostLikesObj;
    } catch (e) {
      console.log(e);
      throw new HttpException(
        'сервис временно недоступен повторите попытку позже',
        HttpStatus.FORBIDDEN,
      );
    }
  }
}
