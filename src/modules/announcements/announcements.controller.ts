import { Body, Controller, Delete, Get, Param, Post, Query, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { CreateAnnouncementDto } from '../repositories/announcement/DTO/create-announcement.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { AnnouncementsService } from './announcements.service';
import { AnnouncementEntity } from '../entities/announcement.entity';

@Controller('announcements')
export class AnnouncementsController {
  constructor(private readonly announcementsService: AnnouncementsService) {}

  @Get('/:userId')
  getAllAnnouncementsByUserId(
    @Param('userId') userId: string,
  ): Promise<AnnouncementEntity[]> {
    return this.announcementsService.getAllAnnouncementsByUserId(+userId);
  }

  @Delete('/:userId/:listingId')
  async deleteAnnouncement(
    @Param('userId') userId: string,
    @Param('listingId') listingId: string,
  ): Promise<void> {
    await this.announcementsService.deleteAnnouncement(+userId, +listingId);
  }

  @Get('/without/:userId')
  async getAllAnnouncementsWithoutUserId(
    @Param('userId') userId: string,
    @Query() query: Record<string, string>,
  ): Promise<AnnouncementEntity[]> {
    return await this.announcementsService.getAllAnnouncementsWithoutUserId(
      +userId,
      query,
    );
  }

  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  createAnnouncement(
    @Body() createAnnouncementDto: CreateAnnouncementDto,
    @UploadedFiles() images: Array<Express.Multer.File> | undefined,
  ) {
    return this.announcementsService.createAnnouncement(
      createAnnouncementDto,
      images,
    );
  }
}
