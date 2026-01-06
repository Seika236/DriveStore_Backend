import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import { CreateFavoriteDto } from '../repositories/favorites/DTO/create-favorite.dto';

@Controller('favorite')
export class FavoriteController {
  constructor(private favoriteService: FavoriteService) {}

  @Get('/all/:userId')
  async getAllFavoritesByUserId(@Param('userId') userId: string) {
    return this.favoriteService.getAllFavoritesByUserId(+userId);
  }

  @Delete('/:listingId/:userId')
  async removeFavoriteByListingId(
    @Param('listingId') listingId: string,
    @Param('userId') userId: string,
  ) {
    return this.favoriteService.removeFavoriteByListingId(+listingId, +userId);
  }

  @Delete('all/:userId')
  async removeAllFavoritesByUserId(@Param('userId') userId: string) {
    return this.favoriteService.removeAllFavoritesByUserId(+userId);
  }

  @Post()
  createFavorite(@Body() createFavoriteDto: CreateFavoriteDto) {
    return this.favoriteService.createFavorite(createFavoriteDto);
  }
}
