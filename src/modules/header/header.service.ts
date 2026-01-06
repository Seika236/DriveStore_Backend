import { Injectable } from '@nestjs/common';
import { HeaderRepository } from '../repositories/header/header.repository';
import { PrismaService } from '../prisma/prisma.service';
import { HeaderEntity } from '../entities/header.entity';

@Injectable()
export class HeaderService implements HeaderRepository {
  constructor(private prismaService: PrismaService) {}

  async getAllHeader(): Promise<HeaderEntity[]> {
    return this.prismaService.header.findMany();
  }

  async getHeaderByName(headerName: string): Promise<HeaderEntity | null> {
    return this.prismaService.header.findFirst({ where: { name: headerName } });
  }

  async createHeader(headerName: string): Promise<HeaderEntity> {
    return this.prismaService.header.create({ data: { name: headerName } });
  }
}
