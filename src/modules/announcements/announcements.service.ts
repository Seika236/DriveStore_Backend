import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { AnnouncementRepository } from '../repositories/announcement/announcement.repository';
import { CreateAnnouncementDto } from '../repositories/announcement/DTO/create-announcement.dto';
import { AnnouncementEntity } from '../entities/announcement.entity';
import { PrismaService } from '../prisma/prisma.service';
import { ListingsService } from '../listings/listings.service';

@Injectable()
export class AnnouncementsService implements AnnouncementRepository {
  constructor(
    private prismaService: PrismaService,
    private listingsService: ListingsService,
  ) {}

  async getAllAnnouncementsByUserId(
    userId: number,
  ): Promise<AnnouncementEntity[]> {
    return this.prismaService.announcements.findMany({ where: { userId } });
  }

  async getAllAnnouncementsWithoutUserId(
    userId: number,
    queries: Record<string, string>,
  ): Promise<AnnouncementEntity[]> {
    const nextCursor = +queries.nextCursor;
    const limit = queries.limit;

    const filters = Object.entries(queries).reduce(
      (acc: Record<string, number>, [key, value]) => {
        if (key === 'nextCursor' || key === 'limit') {
          return acc;
        }

        if (value !== 'null' && value !== 'undefined' && value !== null) {
          acc[key] = +value;
        }
        return acc;
      },
      {},
    );

    const whereConditions = {
      listing: filters,
      ...(!!userId ? { userId: { not: userId } } : {}),
    };

    return this.prismaService.announcements.findMany({
      where: whereConditions,
      include: { listing: { include: { picture: true } } },
      take: +limit,
      orderBy: {
        assignedAt: 'asc',
      },
      ...(!!nextCursor && {
        skip: 1,
        cursor: {
          id: +nextCursor,
        },
      }),
    });
  }

  async deleteAnnouncement(userId: number, listingId: number): Promise<void> {
    await this.prismaService.announcements.delete({
      where: { userId_listingId: { userId, listingId } },
    });

    return;
  }

  async createAnnouncement(
    announcementCreateDto: CreateAnnouncementDto,
    listingImages?: Express.Multer.File[],
  ): Promise<AnnouncementEntity> {
    const { userId, type, brand, category, ...createListingDto } =
      announcementCreateDto;

    const brandObj = await this.prismaService.brands.findFirst({
      where: { name: brand },
    });
    const typeObj = await this.prismaService.types.findFirst({
      where: { name: type },
    });
    const categoryObj = await this.prismaService.categories.findFirst({
      where: { name: category },
    });

    if (!brandObj || !categoryObj || !typeObj) {
      throw new HttpException(
        'Произошла ошибка при создании',
        HttpStatus.NOT_FOUND,
      );
    }

    const listing = await this.listingsService.createListing(
      {
        ...createListingDto,
        categoryId: categoryObj.id,
        typeId: typeObj.id,
        brandId: brandObj.id,
      },
      listingImages,
    );

    return this.prismaService.announcements.create({
      data: { userId, listingId: listing.id },
    });
  }
}
