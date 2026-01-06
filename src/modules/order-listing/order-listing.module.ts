import { Module } from '@nestjs/common';
import { OrderListingController } from './order-listing.controller';
import { OrderListingService } from './order-listing.service';

@Module({
  controllers: [OrderListingController],
  providers: [OrderListingService]
})
export class OrderListingModule {}
