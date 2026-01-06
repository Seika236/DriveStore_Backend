import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserPostViewsRepository } from '../repositories/userPostViews/user-post-views.repository';
import { SetPostViewDto } from '../repositories/userPostViews/DTO/set-post-view.dto';
import { UserPostViewsEntity } from '../entities/user-post-views.entity';

@Injectable()
export class UserPostViewsService implements UserPostViewsRepository {
  constructor(private prismaService: PrismaService) {}

  async checkView(userId: number, postId: number): Promise<boolean> {
    const postView = await this.prismaService.userPostViews.findUnique({
      where: { userId_postId: { userId, postId } },
    });
    if (postView) {
      return true;
    }
    return false;
  }

  async setView(
    setPostViewDto: SetPostViewDto,
  ): Promise<UserPostViewsEntity | void> {
    try {
      const setViewObj = await this.prismaService.userPostViews.create({
        data: setPostViewDto,
        include: { posts: true },
      });

      await this.prismaService.posts.update({
        where: { id: setPostViewDto.postId },
        data: { totalViews: setViewObj.posts.totalViews + 1 },
      });

      return setViewObj;
    } catch (e) {
      console.log(e);
      throw new HttpException(
        'сервис временно недоступен повторите попытку позже',
        HttpStatus.FORBIDDEN,
      );
    }
  }
}
