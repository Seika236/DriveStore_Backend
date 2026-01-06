import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from '../repositories/rooms/DTO/create-room.dto';
import { RoomsEntity } from '../entities/rooms.entity';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  async createRoom(@Body() createRoomDto: CreateRoomDto) {
    return this.roomsService.createRoom(createRoomDto);
  }

  @Get('/:id')
  async getAllRoomsByIdUserId(
    @Param('id') id: string,
  ): Promise<RoomsEntity[] | null> {
    return this.roomsService.getAllRoomsByIdUserId(+id);
  }

  @Delete('/:id')
  async removeRoom(@Param('id') id: string) {
    return this.roomsService.removeRoom(+id);
  }
}
