import { SetMetadata } from '@nestjs/common';
import { AuthConstants } from './auth.constants';

export const Roles = (...roles: string[]) =>
  SetMetadata(AuthConstants.ROLES_KEY, roles);
