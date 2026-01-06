import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CategoryRepository } from '../repositories/category/category.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CategoryEntity } from '../entities/category.entity';
import { CreateCategoryDto } from '../repositories/category/DTO/create-category.dto';
import { UpdateCategoryDto } from '../repositories/category/DTO/update-category.dto';

@Injectable()
export class CategoriesService implements CategoryRepository {
  constructor(private prismaService: PrismaService) {}

  async getCategoryById(id: number): Promise<CategoryEntity> {
    const category = await this.prismaService.categories.findUnique({
      where: { id },
    });
    if (!category) {
      throw new HttpException(
        'не удалось найти категорию по [id]',
        HttpStatus.BAD_REQUEST,
      );
    }
    return category;
  }

  async getAllCategory(): Promise<CategoryEntity[]> {
    return this.prismaService.categories.findMany();
  }

  async createCategory(
    createCategoryDto: CreateCategoryDto,
  ): Promise<CategoryEntity> {
    const category = await this.prismaService.categories.findFirst({
      where: { name: createCategoryDto.name },
    });
    if (category) {
      throw new HttpException(
        'категория с таким названием уже присутствует в базе данных',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.prismaService.categories.create({ data: createCategoryDto });
  }

  async deleteCategory(id: number): Promise<void> {
    const category = await this.prismaService.categories.findUnique({
      where: { id },
    });
    if (!category)
      throw new HttpException(
        'категория с таким [id] отсутствует в бд',
        HttpStatus.BAD_REQUEST,
      );
    await this.prismaService.categories.delete({ where: { id } });
  }

  async updateCategory(
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<CategoryEntity> {
    const category = await this.prismaService.categories.findUnique({
      where: { id: updateCategoryDto.id },
    });
    if (!category) {
      throw new HttpException(
        'категории с таким [id] не существует в бд',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.prismaService.categories.update({
      where: { id: updateCategoryDto.id },
      data: { name: updateCategoryDto.name },
    });
  }
}
