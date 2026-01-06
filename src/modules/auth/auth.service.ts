import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import bcrypt from 'bcrypt';
import { AuthRepository } from '../repositories/auth/auth.repository';
import { AuthorizationDto } from '../repositories/auth/DTO/authorization.dto';
import { ActivationLinkService } from './activation-link.service';
import { RolesService } from '../roles/roles.service';
import { getListFromValue } from './lib/getKeyListFromValue';
import { RoleEntity } from '../entities/role.entity';
import { UserEntity } from '../entities/user.entity';
import { EmailService } from '../email/email.service';
import { isNotNull } from './lib/typeGuard';
import { ProfileService } from '../profile/profile.service';
import { AddressService } from '../address/address.service';

@Injectable()
export class AuthService implements AuthRepository {
  constructor(
    private userService: UsersService,
    private activationLinkService: ActivationLinkService,
    private roleService: RolesService,
    private emailService: EmailService,
    private profileService: ProfileService,
    private addressService: AddressService,
  ) {}

  async ValidateUser(
    email: string,
    password: string,
  ): Promise<Omit<UserEntity, 'password'> | null> {
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      throw new HttpException(
        'не удалось  найти юзера',
        HttpStatus.UNAUTHORIZED,
      );
    }
    const isValidatePassword = await bcrypt.compare(password, user.password);
    if (user && isValidatePassword) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async Authorization(data: AuthorizationDto): Promise<void> {
    const candidate = await this.userService.getUserByEmail(data.email);
    if (candidate) {
      throw new HttpException(
        'пользователь с таким email уже зарегистрирован',
        HttpStatus.UNAUTHORIZED,
      );
    }

    let roles;

    if (data.rolesId) {
      roles = await Promise.all(
        data.rolesId.map((roleId) => {
          return this.roleService.getRoleById(roleId);
        }),
      );
    } else {
      roles = await this.roleService.getRoleByName('ADMIN');
    }

    if (!roles) {
      throw new HttpException('не удалось найти роль', HttpStatus.BAD_REQUEST);
    }

    if (Array.isArray(roles)) {
      if (roles.includes(null)) {
        throw new HttpException(
          'не удалось найти роли',
          HttpStatus.BAD_REQUEST,
        );
      }
    }

    const hashedPassword = await bcrypt.hash(data.password, 6);
    const user = await this.userService.createUser({
      ...data,
      password: hashedPassword,
      rolesId: getListFromValue<RoleEntity | null>(roles)
        .filter(isNotNull)
        .map((roleEntity) => roleEntity.id),
    });

    await this.addressService.createAddress({ userId: user.id });
    await this.profileService.createProfile(user.id);
    const activationLink = await this.activationLinkService.createLink(user.id);
    this.emailService.sendActivationEmail(user.email, activationLink);
  }

  async ActivateEmail(link: string) {
    const activationLink =
      await this.activationLinkService.getActivationLinkByLink(link);

    if (!activationLink) {
      throw new HttpException(
        'пользователь не авторизирован',
        HttpStatus.UNAUTHORIZED,
      );
    }
    await this.userService.activateLink(activationLink.userId);
  }

  async ResendEmail(email: string) {
    const user = await this.userService.getUserByEmail(email);
    if (!user) {
      throw new HttpException(
        'не удалось найти пользователя по указанному email',
        HttpStatus.UNAUTHORIZED,
      );
    }
    const activationLink =
      await this.activationLinkService.getActivationLinkByUserId(user.id);

    if (!activationLink?.link) {
      throw new HttpException(
        'пользователь не получил ссылку авторизации',
        HttpStatus.UNAUTHORIZED,
      );
    }

    await this.emailService.sendActivationEmail(email, activationLink?.link);
  }
}
