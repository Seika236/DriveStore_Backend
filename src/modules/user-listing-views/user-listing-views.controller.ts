import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UserListingViewsService } from './user-listing-views.service';
import { SetListingViewDto } from '../repositories/userListingViews/DTO/set-listing-view.dto';

@Controller('user-listing-views')
export class UserListingViewsController {
  constructor(private userListingViewsService: UserListingViewsService) {}

  @Get('/:userId/:listingId')
  async checkView(
    @Param('userId') userId: string,
    @Param('listingId') listingId: string,
  ) {
    return await this.userListingViewsService.checkView(+userId, +listingId);
  }

  @Post()
  async setView(@Body() setListingViewDto: SetListingViewDto) {
    return await this.userListingViewsService.setView(setListingViewDto);
  }
}
