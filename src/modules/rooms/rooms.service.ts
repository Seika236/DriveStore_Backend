import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { RoomsRepository } from '../repositories/rooms/rooms.repository';
import { CreateRoomDto } from '../repositories/rooms/DTO/create-room.dto';
import { PrismaService } from '../prisma/prisma.service';
import { RoomsEntity } from '../entities/rooms.entity';

@Injectable()
export class RoomsService implements RoomsRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async createRoom(createRoomDto: CreateRoomDto): Promise<RoomsEntity | null> {
    const announcement = await this.prismaService.announcements.findFirst({
      where: { listingId: createRoomDto.listingId },
    });
    if (!announcement) {
      throw new HttpException('товар уже недоступен', HttpStatus.BAD_REQUEST);
    }

    if (announcement.userId === createRoomDto.buyerId) {
      throw new HttpException(
        'вы не можете создать чат для своего товара',
        HttpStatus.BAD_REQUEST,
      );
    }

    const newCreateRoomDto = {
      ...createRoomDto,
      sellerId: announcement.userId,
    };

    const isHasRoom = await this.prismaService.rooms.findUnique({
      where: { buyerId_listingId_sellerId: newCreateRoomDto },
    });
    if (isHasRoom) {
      throw new HttpException('Чат уже создан', HttpStatus.BAD_REQUEST);
    }

    return this.prismaService.rooms.create({ data: newCreateRoomDto });
  }

  async getAllRoomsByIdUserId(id: number): Promise<RoomsEntity[] | null> {
    return this.prismaService.rooms.findMany({
      where: { OR: [{ buyerId: id }, { sellerId: id }] },
      include: { listing: { include: { picture: true } } },
    });
  }

  async removeRoom(id: number): Promise<void> {
    await this.prismaService.rooms.delete({ where: { id } });
  }
}
