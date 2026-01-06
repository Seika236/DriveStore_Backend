import { Injectable } from '@nestjs/common';
import { PropertyRepository } from '../repositories/property/property.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePropertyDto } from '../repositories/property/DTO/create-property.dto';
import { PropertyEntity } from '../entities/propery.entity';

@Injectable()
export class PropertiesService implements PropertyRepository {
  constructor(private prismaService: PrismaService) {}

  async createProperty(
    createPropertyDto: CreatePropertyDto,
  ): Promise<PropertyEntity> {
    return this.prismaService.properties.create({ data: createPropertyDto });
  }

  async getPropertiesByListingId(listingId: number): Promise<PropertyEntity[]> {
    return this.prismaService.properties.findMany({ where: { listingId } });
  }
}
