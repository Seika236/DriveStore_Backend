import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserListingViewsRepository } from '../repositories/userListingViews/user-listing-views.repository';
import { UserListingViewsEntity } from '../entities/user-listing-views.entity';
import { PrismaService } from '../prisma/prisma.service';
import { SetListingViewDto } from '../repositories/userListingViews/DTO/set-listing-view.dto';

@Injectable()
export class UserListingViewsService implements UserListingViewsRepository {
  constructor(private prismaService: PrismaService) {}

  async checkView(userId: number, listingId: number): Promise<boolean> {
    const listingView = await this.prismaService.userListingViews.findUnique({
      where: { userId_listingId: { userId, listingId } },
    });
    if (listingView) {
      return true;
    }
    return false;
  }

  async setView(
    setListingViewDto: SetListingViewDto,
  ): Promise<UserListingViewsEntity | void> {
    try {
      const setViewObj = await this.prismaService.userListingViews.create({
        data: setListingViewDto,
        include: { listing: true },
      });

      await this.prismaService.listings.update({
        where: { id: setListingViewDto.listingId },
        data: { views: setViewObj.listing.views + 1 },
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
