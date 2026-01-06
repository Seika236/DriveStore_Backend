import { Injectable } from '@nestjs/common';
import { RoleRepository } from '../repositories/role/role.repository';
import { RolesVariants } from '../repositories/role/role.constants';
import { RoleEntity } from '../entities/role.entity';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolesService implements RoleRepository {
  constructor(private prismaService: PrismaService) {}

  async createRole(name: RolesVariants): Promise<RoleEntity> {
    return this.prismaService.role.create({ data: { name } });
  }

  async getRoleById(id: number): Promise<RoleEntity | null> {
    return this.prismaService.role.findUnique({ where: { id } });
    // if (!role) {
    //   throw new HttpException(
    //     'не удалось найти роль по [id]',
    //     HttpStatus.BAD_REQUEST,
    //   );
    // }
  }

  async getAllRoles(): Promise<RoleEntity[]> {
    return this.prismaService.role.findMany();
  }

  async getRoleByName(name: RolesVariants): Promise<RoleEntity | null> {
    return this.prismaService.role.findFirst({ where: { name } });
  }
}
