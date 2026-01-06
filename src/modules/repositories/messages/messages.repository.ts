import { MessagesEntity } from '../../entities/messages.entity';
import { CreateMessageDto } from './DTO/create-message.dto';

export interface MessagesRepository {
  createMessage(
    createMessageDto: CreateMessageDto,
  ): Promise<MessagesEntity | null>;
  getAllMessagesByIdRoomId(id: number): Promise<MessagesEntity[] | null>;
  removeMessage(id: number): Promise<void>;
  changeMessage(messageId: number, message: string): Promise<MessagesEntity>;
  changeIsViewed(id: number): Promise<void>;
}
