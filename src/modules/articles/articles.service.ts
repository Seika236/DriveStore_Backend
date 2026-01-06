import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ArticlesRepository } from '../repositories/articles/articles.repository';
import { CreateArticleDto } from '../repositories/articles/DTO/create-article.dto';
import { ArticlesEntity } from '../entities/articles.entity';
import { PrismaService } from '../prisma/prisma.service';
import { TransportService } from '../transport/transport.service';
import { HeaderService } from '../header/header.service';
import { ProfileService } from '../profile/profile.service';
import { FilesService } from '../files/files.service';

@Injectable()
export class ArticlesService implements ArticlesRepository {
  constructor(
    private prismaService: PrismaService,
    private headerService: HeaderService,
    private transportService: TransportService,
    private profileService: ProfileService,
    private filesService: FilesService,
  ) {}

  async getAllArticlesByProfileId(
    profileId: number,
    limit: number,
    cursor: number,
  ): Promise<ArticlesEntity[]> {
    return this.prismaService.articles.findMany({
      orderBy: {
        id: 'desc',
      },
      ...(cursor && {
        skip: 1,
        cursor: {
          id: cursor,
        },
      }),
      take: limit,
      where: { profileId },
      include: { transport: true, header: true, profile: true },
    });
  }

  async getAllArticles(
    limit: number,
    cursor: number,
  ): Promise<ArticlesEntity[]> {
    return this.prismaService.articles.findMany({
      where: {
        isPublic: true,
      },
      orderBy: {
        id: 'desc',
      },
      ...(limit && { take: limit }),
      ...(cursor && {
        skip: 1,
        cursor: {
          id: cursor,
        },
      }),

      include: { transport: true, header: true, profile: true },
    });
  }

  async getArticlesById(id: number): Promise<ArticlesEntity | null> {
    return this.prismaService.articles.findUnique({
      where: { id },
      include: {
        transport: true,
        header: true,
        profile: { include: { user: { select: { name: true } } } },
        articlesImages: true,
      },
    });
  }

  async createArticle(
    createArticleDto: CreateArticleDto,
    images: Array<Express.Multer.File> | undefined,
  ): Promise<ArticlesEntity> {
    const profile = await this.profileService.getProfileById(
      +createArticleDto.profileId,
    );
    if (!profile) {
      throw new HttpException(
        'не удалось найти profile',
        HttpStatus.BAD_REQUEST,
      );
    }

    const transport = await this.transportService.getTransportByName(
      createArticleDto.transport,
    );
    if (!transport) {
      throw new HttpException(
        'не удалось найти транспорт',
        HttpStatus.BAD_REQUEST,
      );
    }

    const header = await this.headerService.getHeaderByName(
      createArticleDto.header,
    );
    if (!header) {
      throw new HttpException(
        'не удалось найти рубрику',
        HttpStatus.BAD_REQUEST,
      );
    }

    const {
      transport: transportName,
      header: headerName,
      ...createArticleObj
    } = createArticleDto;

    const article = await this.prismaService.articles.create({
      data: {
        ...createArticleObj,
        transportId: transport.id,
        isPublic: createArticleDto.isPublic === 'true',
        headerId: header.id,
      },
    });

    if (images) {
      const queue = images.map((imageFile) => {
        return this.filesService.writeImagesFile(imageFile);
      });
      const imageNames = await Promise.all(queue);
      for (let name of imageNames) {
        await this.prismaService.articleImages.create({
          data: { articleId: article.id, image_name: name },
        });
      }
    }
    return article;
  }

  async deleteArticle(id: number): Promise<void> {
    await this.prismaService.articles.delete({ where: { id } });
  }
}
