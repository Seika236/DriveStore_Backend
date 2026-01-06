import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PostsRepository } from '../repositories/posts/posts.repository';
import { CreatePostDto } from '../repositories/posts/DTO/create-post.dto';
import { PostEntity } from '../entities/post.entity';
import { PrismaService } from '../prisma/prisma.service';
import { HeaderService } from '../header/header.service';
import { TransportService } from '../transport/transport.service';
import { SurveyService } from '../survey/survey.service';
import { FilesService } from '../files/files.service';

@Injectable()
export class PostsService implements PostsRepository {
  constructor(
    private prismaService: PrismaService,
    private headerService: HeaderService,
    private transportService: TransportService,
    private surveyService: SurveyService,
    private filesService: FilesService,
  ) {}

  async getAllPostsByProfileId(
    profileId: number,
    limit: number,
    cursor: number,
  ): Promise<PostEntity[]> {
    return this.prismaService.posts.findMany({
      orderBy: {
        id: 'desc',
      },
      take: limit,
      ...(cursor && {
        skip: 1,
        cursor: {
          id: cursor,
        },
      }),
      where: { profileId },
      include: {
        transport: true,
        header: true,
        survey: { include: { questions: true } },
        profile: true,
      },
    });
  }

  async getAllPosts(limit: number, cursor: number): Promise<PostEntity[]> {
    return this.prismaService.posts.findMany({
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
      include: {
        transport: true,
        header: true,
        survey: { include: { questions: true } },
        profile: true,
      },
    });
  }

  async getPostById(id: number): Promise<PostEntity | null> {
    return this.prismaService.posts.findFirst({
      where: { id },
      include: {
        transport: true,
        header: true,
        survey: { include: { questions: true } },
        profile: { include: { user: { select: { name: true } } } },
        postsImages: true,
      },
    });
  }

  async createPost(
    createPostDto: CreatePostDto,
    images: Array<Express.Multer.File> | undefined,
  ): Promise<PostEntity> {
    const transport = await this.transportService.getTransportByName(
      createPostDto.transport,
    );

    if (!transport) {
      throw new HttpException(
        'не удалось найти транспорт',
        HttpStatus.BAD_REQUEST,
      );
    }

    const header = await this.headerService.getHeaderByName(
      createPostDto.header,
    );
    if (!header) {
      throw new HttpException(
        'не удалось найти рубрику',
        HttpStatus.BAD_REQUEST,
      );
    }

    const {
      survey,
      transport: transportName,
      header: headerName,
      ...createPostObj
    } = createPostDto;

    let surveyObj = null;
    if (survey) {
      surveyObj = await this.surveyService.createSurvey(survey);
    }
    const post = await this.prismaService.posts.create({
      data: {
        ...createPostObj,
        isPublic: createPostDto.isPublic === 'true',
        transportId: transport.id,
        headerId: header.id,
        surveyId: surveyObj?.id,
      },
    });

    if (images?.length) {
      const queue = images.map((imageFile) => {
        return this.filesService.writeImagesFile(imageFile);
      });
      const imageNames = await Promise.all(queue);
      for (let name of imageNames) {
        await this.prismaService.postsImages.create({
          data: { postsId: post.id, image_name: name },
        });
      }
    }

    return post;
  }

  async deletePost(id: number): Promise<void> {
    await this.prismaService.posts.delete({ where: { id } });
  }
}
