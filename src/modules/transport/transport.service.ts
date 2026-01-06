import { Injectable } from '@nestjs/common';
import { TransportRepository } from '../repositories/transport/transport.repository';
import { TransportEntity } from '../entities/transport.entity';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TransportService implements TransportRepository {
  constructor(private prismaService: PrismaService) {}

  async getTransportByName(
    transportName: string,
  ): Promise<TransportEntity | null> {
    return this.prismaService.transport.findFirst({
      where: { name: transportName },
    });
  }

  async getAllTransports(): Promise<TransportEntity[]> {
    return this.prismaService.transport.findMany();
  }

  createTransport(transportName: string): Promise<TransportEntity> {
    return this.prismaService.transport.create({
      data: { name: transportName },
    });
  }
}
