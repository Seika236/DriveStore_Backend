import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from '../repositories/messages/DTO/create-message.dto';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messageService: MessagesService) {}

  @Get(':id')
  async getAllMessagesByIdRoomId(@Param('id') id: number) {
    return this.messageService.getAllMessagesByIdRoomId(id);
  }

  @Patch(':id')
  async changeIsViewed(@Param('id') id: number) {
    return this.messageService.changeIsViewed(id);
  }

  @Post()
  async createMessage(@Body() createMessageDto: CreateMessageDto) {
    return this.messageService.createMessage(createMessageDto);
  }

  @Delete(':id')
  async removeMessage(@Param('id') id: number) {
    return this.messageService.removeMessage(id);
  }
}
