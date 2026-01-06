import { Body, Controller, Delete, Get, Param, Patch, Post, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { CreateListingDto } from '../repositories/listing/DTO/create-listing.dto';
import { UpdateListingDto } from '../repositories/listing/DTO/update-listing.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';

@Controller('listings')
export class ListingsController {
  constructor(private listingService: ListingsService) {}

  @Get('/:id')
  async getListingById(@Param('id') id: string) {
    return await this.listingService.getListingById(+id);
  }

  @Get()
  async getAllListings() {
    return await this.listingService.getAllListings();
  }

  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async createListing(
    @Body() createListingDto: CreateListingDto,
    @UploadedFiles() images: Array<Express.Multer.File> | undefined,
  ) {
    return await this.listingService.createListing(createListingDto, images);
  }

  @Patch()
  async updateListing(@Body() updateListingDto: UpdateListingDto) {
    return await this.listingService.updateListing(updateListingDto);
  }

  @Delete('/:id')
  async deleteListing(@Param('id') id: string) {
    await this.listingService.deleteListing(+id);
    return 'listing был успешно удалён';
  }
}
