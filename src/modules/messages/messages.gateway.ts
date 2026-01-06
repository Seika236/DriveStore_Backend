import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from '../repositories/messages/DTO/create-message.dto';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: { origin: 'http://localhost:3000' },
})
export class MessagesGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(private readonly messagesService: MessagesService) {}

  afterInit(server: any): any {
    console.log('Websocket is running on port ');
  }

  handleDisconnect(client: any): any {
    console.log('user disconnected');
  }

  handleConnection(client: any): any {
    console.log('User connected');
  }

  @SubscribeMessage('create_message')
  async createMessage(
    @MessageBody() data: CreateMessageDto,
    @ConnectedSocket() client: any,
  ) {
    const newMessage = await this.messagesService.createMessage(data);
    this.server
      .to(String(data.roomId))
      .emit('subscribe_to_get_messages', newMessage);
  }

  @SubscribeMessage('join_room')
  async joinRoom(
    @MessageBody() data: { roomId: number },
    @ConnectedSocket() client: any,
  ) {
    client.join(String(data.roomId));
    client.emit('join_room', 'connected');
  }

  @SubscribeMessage('delete_message')
  deleteMessage(@MessageBody() data: string, @ConnectedSocket() client: any) {
    console.log(data);
  }

  @SubscribeMessage('update_message')
  async updateMessage(
    @MessageBody() data: { messageId: number; roomId: number; message: string },
    @ConnectedSocket() client: any,
  ) {
    const newMessage = await this.messagesService.changeMessage(
      data.messageId,
      data.message,
    );
    this.server
      .to(String(data.roomId))
      .emit('subscribe_to_update_messages', newMessage);
  }
}
