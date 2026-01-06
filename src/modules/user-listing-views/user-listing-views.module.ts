import { Module } from '@nestjs/common';
import { UserListingViewsController } from './user-listing-views.controller';
import { UserListingViewsService } from './user-listing-views.service';

@Module({
  controllers: [UserListingViewsController],
  providers: [UserListingViewsService]
})
export class UserListingViewsModule {}
