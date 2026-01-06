import { CreateRoomDto } from './DTO/create-room.dto';
import { RoomsEntity } from '../../entities/rooms.entity';

export interface RoomsRepository {
  createRoom(createRoomDto: CreateRoomDto): Promise<RoomsEntity | null>;
  getAllRoomsByIdUserId(id: number): Promise<RoomsEntity[] | null>;
  removeRoom(id: number): Promise<void>;
}
