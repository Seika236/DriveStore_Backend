import { Test, TestingModule } from '@nestjs/testing';
import { OrderListingController } from './order-listing.controller';

describe('OrderListingController', () => {
  let controller: OrderListingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrderListingController],
    }).compile();

    controller = module.get<OrderListingController>(OrderListingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
