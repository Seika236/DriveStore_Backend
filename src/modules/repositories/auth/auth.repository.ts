import { UserEntity } from '../../entities/user.entity';
import { AuthorizationDto } from './DTO/authorization.dto';

export interface AuthRepository {
  Authorization(data: AuthorizationDto): Promise<void>;
  ValidateUser(
    email: string,
    password: string,
  ): Promise<Omit<UserEntity, 'password'> | null>;
  ActivateEmail(link: string): void;
  ResendEmail(email: string): Promise<void>;
}
