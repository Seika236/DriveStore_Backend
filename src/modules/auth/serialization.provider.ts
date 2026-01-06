import { Injectable } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';
import { UserEntity } from '../entities/user.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthSerializer extends PassportSerializer {
  constructor(private readonly usersService: UsersService) {
    super();
  }
  serializeUser(
    user: UserEntity,
    done: (err: Error | null, user: { email: string }) => void,
  ) {
    done(null, { email: user.email });
  }

  async deserializeUser(
    payload: { email: string },
    done: (
      err: string | null,
      user: Omit<UserEntity, 'password'> | null,
    ) => void,
  ) {
    const user = await this.usersService.getUserByEmail(payload.email);
    if (!user) {
      return done(
        `Could not deserialize user: user with ${payload.email} could not be found`,
        null,
      );
    }
    done(null, user);
  }
}
