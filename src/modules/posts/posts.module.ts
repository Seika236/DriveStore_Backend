import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { TransportModule } from '../transport/transport.module';
import { HeaderModule } from '../header/header.module';
import { SurveyModule } from '../survey/survey.module';

@Module({
  imports: [TransportModule, HeaderModule, SurveyModule],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
