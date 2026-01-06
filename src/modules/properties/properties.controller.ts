import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from '../repositories/property/DTO/create-property.dto';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Post()
  async createProperty(
    @Body()
    createPropertyDto: CreatePropertyDto,
  ) {
    return this.propertiesService.createProperty(createPropertyDto);
  }

  @Get('/:id')
  async getPropertiesByListingId(@Param('id') listingId: string) {
    return this.propertiesService.getPropertiesByListingId(+listingId);
  }
}
