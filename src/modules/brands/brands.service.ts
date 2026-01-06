import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { BrandRepository } from '../repositories/brand/brand.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBrandDto } from '../repositories/brand/DTO/create-brand.dto';
import { BrandEntity } from '../entities/brand.entity';
import { UpdateBrandDto } from '../repositories/brand/DTO/update-brand.dto';

@Injectable()
export class BrandsService implements BrandRepository {
  constructor(private prismaService: PrismaService) {}

  async createBrand(brand: CreateBrandDto): Promise<BrandEntity> {
    const createdBrand = await this.prismaService.brands.findFirst({
      where: { name: brand.name },
    });
    if (createdBrand) {
      throw new HttpException(
        'бренд с таким названием уже присутствует в базе данных',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.prismaService.brands.create({ data: brand });
  }

  async getAllBrands(): Promise<BrandEntity[]> {
    return this.prismaService.brands.findMany();
  }

  async getBrandById(id: number): Promise<BrandEntity> {
    const brand = await this.prismaService.brands.findUnique({ where: { id } });
    if (!brand) {
      throw new HttpException(
        'не удалось найти бренд по [id]',
        HttpStatus.BAD_REQUEST,
      );
    }
    return brand;
  }

  async updateBrand(updateBrandDto: UpdateBrandDto): Promise<BrandEntity> {
    const brand = await this.prismaService.brands.findUnique({
      where: { id: updateBrandDto.id },
    });
    if (!brand) {
      throw new HttpException(
        'бренда с таким [id] не существует в бд',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.prismaService.brands.update({
      where: { id: updateBrandDto.id },
      data: { name: updateBrandDto.name },
    });
  }

  async deleteBrand(id: number): Promise<void> {
    const brand = await this.prismaService.brands.findUnique({
      where: { id },
    });
    if (!brand)
      throw new HttpException(
        'бренд с таким [id] отсутствует в бд',
        HttpStatus.BAD_REQUEST,
      );
    await this.prismaService.brands.delete({ where: { id } });
  }
}
