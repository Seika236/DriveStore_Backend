import { Injectable } from '@nestjs/common';
import { ProfileRepository } from '../repositories/profile/profile.repository';
import { ProfileEntity } from '../entities/profile.entity';
import { PrismaService } from '../prisma/prisma.service';
import { FilesService } from '../files/files.service';

@Injectable()
export class ProfileService implements ProfileRepository {
  constructor(
    private prismaService: PrismaService,
    private fileService: FilesService,
  ) {}

  async getProfileById(id: number): Promise<ProfileEntity | null> {
    return this.prismaService.profile.findFirst({
      where: { id },
      include: {
        user: { select: { name: true } },
        posts: { select: { id: true, createdAt: true, profileId: true } },
        articles: { select: { id: true, createdAt: true, profileId: true } },
      },
    });
  }

  async setProfileImg(
    file: Express.Multer.File,
    id: number,
  ): Promise<ProfileEntity> {
    const imageName = await this.fileService.writeImagesFile(file);
    return this.prismaService.profile.update({
      where: { id },
      data: { profileImg: imageName },
    });
  }

  async createProfile(userId: number): Promise<ProfileEntity> {
    return this.prismaService.profile.create({ data: { userId: userId } });
  }
}
