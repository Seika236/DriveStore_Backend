import { Injectable } from '@nestjs/common';
import { AddressRepository } from '../repositories/address/address.repository';
import { CreateAddressDto } from '../repositories/address/DTO/create-address.dto';
import { AddressEntity } from '../entities/address.entity';
import { PrismaService } from '../prisma/prisma.service';
import { ChangeAddressDto } from '../repositories/address/DTO/change-address.dto';

@Injectable()
export class AddressService implements AddressRepository {
  constructor(private prismaService: PrismaService) {}

  async getAddressById(id: number): Promise<AddressEntity | null> {
    return this.prismaService.address.findUnique({
      where: { id },
    });
  }

  async getAddressByUserId(id: number): Promise<AddressEntity | null> {
    return this.prismaService.address.findFirst({ where: { userId: id } });
  }

  async changeAddress(
    changeAddressDto: ChangeAddressDto,
  ): Promise<AddressEntity> {
    return this.prismaService.address.update({
      where: { id: changeAddressDto.addressId },
      data: { city: changeAddressDto.city },
    });
  }

  async getAllAddresses(): Promise<AddressEntity[]> {
    return this.prismaService.address.findMany();
  }

  async createAddress(address: CreateAddressDto): Promise<AddressEntity> {
    return this.prismaService.address.create({
      data: {
        ...address,
      },
    });
  }
}
