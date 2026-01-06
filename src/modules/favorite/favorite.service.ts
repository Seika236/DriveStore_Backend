import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { FavoriteRepository } from '../repositories/favorites/favorite.repository';
import { FavoritesEntity } from '../entities/favorites.entity';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFavoriteDto } from '../repositories/favorites/DTO/create-favorite.dto';

@Injectable()
export class FavoriteService implements FavoriteRepository {
  constructor(private prismaService: PrismaService) {}

  async getAllFavoritesByUserId(id: number): Promise<FavoritesEntity[]> {
    return this.prismaService.favorites.findMany({
      where: { userId: +id },
    });
  }

  async createFavorite(
    createFavoriteDto: CreateFavoriteDto,
  ): Promise<FavoritesEntity> {
    const favoriteObj = await this.prismaService.favorites.findFirst({
      where: createFavoriteDto,
    });
    if (favoriteObj) {
      throw new HttpException(
        'эта машина уже в избранных',
        HttpStatus.BAD_REQUEST,
      );
    }

    const announcement = await this.prismaService.announcements.findFirst({
      where: createFavoriteDto,
    });
    if (announcement) {
      throw new HttpException(
        'Вы не можете добавить свой товар в избранные',
        HttpStatus.BAD_REQUEST,
      );
    }

    return this.prismaService.favorites.create({ data: createFavoriteDto });
  }

  async removeAllFavoritesByUserId(id: number): Promise<void> {
    await this.prismaService.favorites.deleteMany({ where: { userId: +id } });
  }

  async removeFavoriteByListingId(
    listingId: number,
    userId: number,
  ): Promise<void> {
    await this.prismaService.favorites.delete({
      where: { userId_listingId: { listingId, userId } },
    });
  }
}
