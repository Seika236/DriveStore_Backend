import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { UserRepository } from '../repositories/user/user.repository';
import { CreateUserDto } from '../repositories/user/DTO/create-user.dto';
import { ChangeRoleDto } from '../repositories/user/DTO/change-role.dto';
import { UserEntity } from '../entities/user.entity';
import { RolesService } from '../roles/roles.service';
import { ChangeUserDto } from '../repositories/user/DTO/change-user.dto';
import { AddressService } from '../address/address.service';

@Injectable()
export class UsersService implements UserRepository {
  constructor(
    private prismaService: PrismaService,
    private rolesService: RolesService,
    private addressService: AddressService,
  ) {}

  async getUserById(id: number) {
    const user = await this.prismaService.user.findUnique({
      where: {
        id,
      },
    });
    return user;
  }

  async getUserByEmail(email: string) {
    return this.prismaService.user.findUnique({
      where: {
        email,
      },
      include: { role: true, profile: true, address: true },
    });
  }

  async createUser(user: CreateUserDto) {
    const { rolesId, ...userData } = user;
    return this.prismaService.user.create({
      data: {
        ...userData,
        role: {
          connect: rolesId.map((roleId) => ({
            id: roleId,
          })),
        },
      },
    });
  }

  async changeUser(user: ChangeUserDto): Promise<UserEntity> {
    const { id, city, ...changeObj } = user;
    const userAddress = await this.addressService.getAddressByUserId(id);
    if (userAddress) {
      const isChangeAddress = userAddress.city === city;
      if (!isChangeAddress) {
        await this.addressService.changeAddress({
          addressId: userAddress.id,
          city,
        });
      }
    }
    return this.prismaService.user.update({ where: { id }, data: changeObj });
  }

  async addRole(changeRoleDto: ChangeRoleDto): Promise<void> {
    const { role, id } = changeRoleDto;
    const user = await this.prismaService.user.findUnique({
      where: { id: +id },
      include: { role: true },
    });
    if (!user) {
      throw new HttpException(
        'не удалось найти user с таким [id]',
        HttpStatus.BAD_REQUEST,
      );
    }

    const userRoles = user.role.map((role) => {
      return role.name;
    });

    if (userRoles.includes(role)) {
      throw new HttpException(
        `пользователь уже обладает правами ${role}`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const roleEntity = await this.rolesService.getRoleByName(role);
    if (!roleEntity) {
      throw new HttpException(
        'не удалось найти роль по [id]',
        HttpStatus.BAD_REQUEST,
      );
    }

    await this.prismaService.user.update({
      where: { id: +id },
      data: { role: { connect: { id: roleEntity.id } } },
    });
  }

  async removeRole(changeRoleDto: ChangeRoleDto): Promise<void> {
    const { role, id } = changeRoleDto;
    const user = await this.prismaService.user.findUnique({
      where: { id: +id },
      include: { role: true },
    });
    if (!user) {
      throw new HttpException(
        'не удалось найти user с таким [id]',
        HttpStatus.BAD_REQUEST,
      );
    }

    const userRoles = user.role.map((role) => {
      return role.name;
    });

    if (!userRoles.includes(role)) {
      throw new HttpException(
        `пользователь не обладает правами ${role}`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const roleEntity = await this.rolesService.getRoleByName(role);
    if (!roleEntity) {
      throw new HttpException(
        'не удалось найти роль по [id]',
        HttpStatus.BAD_REQUEST,
      );
    }

    await this.prismaService.user.update({
      where: { id: +id },
      data: { role: { disconnect: { id: roleEntity.id } } },
    });
  }

  async deleteUser(id: number): Promise<void> {
    await this.prismaService.user.delete({ where: { id } });
  }

  async activateLink(userId: number): Promise<void> {
    await this.prismaService.user.update({
      where: { id: userId },
      data: { isActive: true },
    });
  }
}
