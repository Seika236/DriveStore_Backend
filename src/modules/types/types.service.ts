import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { TypeRepository } from '../repositories/type/type.repository';
import { CreateTypeDto } from '../repositories/type/DTO/create-type.dto';
import { TypeEntity } from '../entities/type.entity';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateTypeDto } from '../repositories/type/DTO/update-type.dto';

@Injectable()
export class TypesService implements TypeRepository {
  constructor(private prismaService: PrismaService) {}

  async createType(createTypeDto: CreateTypeDto): Promise<TypeEntity> {
    const type = await this.prismaService.types.findFirst({
      where: { name: createTypeDto.name },
    });
    if (type) {
      throw new HttpException(
        'тип с таким названием уже присутствует в базе данных',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.prismaService.types.create({
      data: createTypeDto,
    });
  }

  async updateType(updateTypeDto: UpdateTypeDto): Promise<TypeEntity> {
    const { categoryId, id, name } = updateTypeDto;
    if (categoryId && name) {
      return this.prismaService.types.update({
        where: { id },
        data: { name, categoryId },
      });
    }
    if (!categoryId && name) {
      return this.prismaService.types.update({ where: { id }, data: { name } });
    }
    if (categoryId && !name) {
      return this.prismaService.types.update({
        where: { id },
        data: { categoryId },
      });
    }
    throw new HttpException(
      'отправлены невалидные данные',
      HttpStatus.BAD_REQUEST,
    );
  }

  async deleteType(id: number): Promise<void> {
    const type = await this.prismaService.types.findUnique({
      where: { id },
    });
    if (!type)
      throw new HttpException(
        'тип с таким [id] отсутствует в бд',
        HttpStatus.BAD_REQUEST,
      );
    await this.prismaService.types.delete({ where: { id: id } });
  }

  async getAllTypes(): Promise<TypeEntity[]> {
    return this.prismaService.types.findMany({ include: { category: true } });
  }

  async getTypeById(id: number): Promise<TypeEntity> {
    const type = await this.prismaService.types.findUnique({ where: { id } });
    if (!type) {
      throw new HttpException(
        'не удалось найти тип по [id]',
        HttpStatus.BAD_REQUEST,
      );
    }
    return type;
  }
}
