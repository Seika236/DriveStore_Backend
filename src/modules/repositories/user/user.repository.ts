import { UserEntity } from '../../entities/user.entity';
import { CreateUserDto } from './DTO/create-user.dto';
import { ChangeRoleDto } from './DTO/change-role.dto';
import { ChangeUserDto } from './DTO/change-user.dto';

export interface UserRepository {
  getUserById(id: number): Promise<UserEntity | null>;
  getUserByEmail(email: string): Promise<UserEntity | null>;
  createUser(user: CreateUserDto): Promise<UserEntity>;
  changeUser(user: ChangeUserDto): Promise<UserEntity>;
  activateLink(userId: number): Promise<void>;
  addRole(changeRoleDto: ChangeRoleDto): Promise<void>;
  removeRole(changeRoleDto: ChangeRoleDto): Promise<void>;
  deleteUser(id: number): Promise<void>;
}
