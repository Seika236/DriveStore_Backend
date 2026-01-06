import { Module } from '@nestjs/common';
import { ArticlesController } from './articles.controller';
import { ArticlesService } from './articles.service';
import { HeaderModule } from '../header/header.module';
import { TransportModule } from '../transport/transport.module';
import { ProfileModule } from '../profile/profile.module';

@Module({
  imports: [HeaderModule, TransportModule, ProfileModule],
  controllers: [ArticlesController],
  exports: [ArticlesService],
  providers: [ArticlesService],
})
export class ArticlesModule {}
