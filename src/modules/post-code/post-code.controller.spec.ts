import { Test, TestingModule } from '@nestjs/testing';
import { PostCodeController } from './post-code.controller';

describe('PostCodeController', () => {
  let controller: PostCodeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PostCodeController],
    }).compile();

    controller = module.get<PostCodeController>(PostCodeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
