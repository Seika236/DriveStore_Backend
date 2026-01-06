import { Module } from '@nestjs/common';
import { PostCodeController } from './post-code.controller';
import { PostCodeService } from './post-code.service';

@Module({
  controllers: [PostCodeController],
  providers: [PostCodeService]
})
export class PostCodeModule {}
