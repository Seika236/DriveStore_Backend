import { Injectable } from '@nestjs/common';
import { MessagesRepository } from '../repositories/messages/messages.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from '../repositories/messages/DTO/create-message.dto';
import { MessagesEntity } from '../entities/messages.entity';

@Injectable()
export class MessagesService implements MessagesRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async getAllMessagesByIdRoomId(id: number): Promise<MessagesEntity[] | null> {
    return this.prismaService.messages.findMany({
      where: { roomId: id },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async changeMessage(
    messageId: number,
    message: string,
  ): Promise<MessagesEntity> {
    return this.prismaService.messages.update({
      where: { id: messageId },
      data: { message },
    });
  }

  async changeIsViewed(id: number): Promise<void> {
    await this.prismaService.messages.update({
      where: { id },
      data: { isViewed: true },
    });
  }

  async createMessage(
    createMessageDto: CreateMessageDto,
  ): Promise<MessagesEntity | null> {
    return this.prismaService.messages.create({
      data: createMessageDto,
    });
  }

  async removeMessage(id: number): Promise<void> {
    await this.prismaService.messages.delete({
      where: { id },
    });
  }
}
