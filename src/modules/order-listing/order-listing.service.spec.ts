import { Test, TestingModule } from '@nestjs/testing';
import { OrderListingService } from './order-listing.service';

describe('OrderListingService', () => {
  let service: OrderListingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrderListingService],
    }).compile();

    service = module.get<OrderListingService>(OrderListingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
