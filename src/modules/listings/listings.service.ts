import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ListingRepository } from '../repositories/listing/listing.repository';
import { PrismaService } from '../prisma/prisma.service';
import { ListingEntity } from '../entities/listing.entity';
import { CreateListingDto } from '../repositories/listing/DTO/create-listing.dto';
import { UpdateListingDto } from '../repositories/listing/DTO/update-listing.dto';
import { PropertiesService } from '../properties/properties.service';
import { FilesService } from '../files/files.service';

@Injectable()
export class ListingsService implements ListingRepository {
  constructor(
    private prismaService: PrismaService,
    private properiesService: PropertiesService,
    private filesService: FilesService,
  ) {}

  async getListingById(id: number): Promise<ListingEntity> {
    const listing = await this.prismaService.listings.findUnique({
      where: { id },
      include: {
        type: true,
        brand: true,
        category: true,
        picture: true,
        property: true,
      },
    });
    if (!listing) {
      throw new HttpException('не удалось найти товар', HttpStatus.BAD_REQUEST);
    }
    return listing;
  }

  async getAllListings(): Promise<ListingEntity[]> {
    return this.prismaService.listings.findMany();
  }

  async createListing(
    createListingDto: CreateListingDto,
    images?: Express.Multer.File[],
  ): Promise<ListingEntity> {
    const { properties, ...createListing } = createListingDto;

    const listing = await this.prismaService.listings.create({
      data: { ...createListing, views: 0 },
    });

    await this.prismaService.brands.update({
      where: { id: createListing.brandId },
      data: { totalCars: { increment: 1 } },
    });

    properties.forEach((property) => {
      this.properiesService.createProperty({
        title: property.title,
        description: property.description,
        listingId: listing.id,
      });
    });

    if (images?.length) {
      const queue = images.map((imageFile) => {
        return this.filesService.writeImagesFile(imageFile);
      });
      const imageNames = await Promise.all(queue);
      for (let name of imageNames) {
        await this.prismaService.lisitngImages.create({
          data: { listingId: listing.id, image_name: name },
        });
      }
    }

    return listing;
  }

  async updateListing(
    updateListingDto: UpdateListingDto,
  ): Promise<ListingEntity> {
    if (Object.keys(updateListingDto).length === 1) {
      throw new HttpException(
        'не было передано данных для обновления listing',
        HttpStatus.BAD_REQUEST,
      );
    }
    const updateProperties: UpdateListingDto = { id: updateListingDto.id };

    let key: keyof typeof updateListingDto;
    for (key in updateListingDto) {
      if (key === 'id') continue;

      if (!!updateListingDto[key]) {
        updateProperties[key] = updateListingDto[key];
      }
    }

    return this.prismaService.listings.update({
      where: { id: updateProperties.id },
      data: { ...updateProperties },
    });
  }

  async deleteListing(id: number): Promise<void> {
    const listing = await this.prismaService.listings.findUnique({
      where: { id },
    });

    if (!listing) {
      throw new HttpException(
        'не удалось удалить, повторите попытку позже',
        HttpStatus.FORBIDDEN,
      );
    }

    await this.prismaService.brands.update({
      where: { id: listing.brandId },
      data: { totalCars: { decrement: 1 } },
    });
    await this.prismaService.listings.delete({ where: { id } });
  }
}
