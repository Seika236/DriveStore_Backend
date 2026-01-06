import { Injectable } from '@nestjs/common';
import { ActivationLinkRepository } from '../repositories/activationLink/activation-link.repository';
import { PrismaService } from '../prisma/prisma.service';
import { ActivationLinkEntity } from '../entities/activation-link.entity';
import uuid from 'uuid';

@Injectable()
export class ActivationLinkService implements ActivationLinkRepository {
  constructor(private prismaService: PrismaService) {}

  async getActivationLinkByUserId(
    userId: number,
  ): Promise<ActivationLinkEntity | null> {
    const activationLink = await this.prismaService.activationLink.findUnique({
      where: { userId },
    });
    return activationLink;
  }

  async createLink(userId: number): Promise<string> {
    const link = `${process.env.HOST_URL}:${process.env.PORT}/auth/activate/${uuid.v4()}`;
    await this.prismaService.activationLink.create({ data: { userId, link } });
    return link;
  }

  async getActivationLinkByLink(
    link: string,
  ): Promise<ActivationLinkEntity | null> {
    const findLink = `${process.env.HOST_URL}:${process.env.PORT}/auth/activate/${link}`;
    const activationLink = await this.prismaService.activationLink.findFirst({
      where: { link: findLink },
    });
    return activationLink;
  }
}
