import { Module } from '@nestjs/common';
import { AnnouncementsController } from './announcements.controller';
import { AnnouncementsService } from './announcements.service';
import { ListingModule } from '../listings/listing.module';

@Module({
  controllers: [AnnouncementsController],
  providers: [AnnouncementsService],
  imports: [ListingModule],
})
export class AnnouncementsModule {}
