import { AnnouncementEntity } from '../../entities/announcement.entity';
import { CreateAnnouncementDto } from './DTO/create-announcement.dto';

export interface AnnouncementRepository {
  createAnnouncement(
    announcementCreateDto: CreateAnnouncementDto,
    listingImages?: Express.Multer.File[] | undefined,
  ): Promise<AnnouncementEntity>;
  deleteAnnouncement(userId: number, listingId: number): Promise<void>;
  getAllAnnouncementsByUserId(userId: number): Promise<AnnouncementEntity[]>;
  getAllAnnouncementsWithoutUserId(
    userId: number,
    queries: Record<string, string>,
  ): Promise<AnnouncementEntity[]>;
}
