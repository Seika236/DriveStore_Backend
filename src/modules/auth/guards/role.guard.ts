import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthConstants } from '../auth.constants';

type RoleObjType = {
  id: number;
  name: string;
};

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    if (!req.user) {
      throw new HttpException(
        'польователь не авторизирован',
        HttpStatus.UNAUTHORIZED,
      );
    }
    try {
      const userRoles: string[] = req.user.role.map(
        (roleObj: RoleObjType) => roleObj.name,
      );
      const requerdRoles = this.reflector.getAllAndOverride<string[]>(
        AuthConstants.ROLES_KEY,
        [context.getHandler(), context.getClass()],
      );
      const isAllow = userRoles.some((userRole) =>
        requerdRoles.includes(userRole),
      );
      if (!isAllow) {
        throw new HttpException(
          'у пользователя недостаточно прав',
          HttpStatus.FORBIDDEN,
        );
      }

      return true;
    } catch (e) {
      console.log(e);
      throw new HttpException(e.message, HttpStatus.FORBIDDEN);
    }
  }
}
