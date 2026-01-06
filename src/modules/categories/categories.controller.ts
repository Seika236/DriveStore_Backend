import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoryEntity } from '../entities/category.entity';
import { CreateCategoryDto } from '../repositories/category/DTO/create-category.dto';
import { UpdateCategoryDto } from '../repositories/category/DTO/update-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get('/:id')
  async getCategoryById(@Param('id') id: string): Promise<CategoryEntity> {
    return await this.categoriesService.getCategoryById(+id);
  }

  @Get()
  async getAllCategory(): Promise<CategoryEntity[]> {
    return this.categoriesService.getAllCategory();
  }

  @Post()
  async createCategory(
    @Body() createCategoryDto: CreateCategoryDto,
  ): Promise<CategoryEntity> {
    return this.categoriesService.createCategory(createCategoryDto);
  }

  @Patch()
  async updateCategory(
    @Body() updateCategoryDto: UpdateCategoryDto,
  ): Promise<CategoryEntity> {
    return this.categoriesService.updateCategory(updateCategoryDto);
  }

  @Delete('/:id')
  async deleteCategory(@Param('id') id: string) {
    await this.categoriesService.deleteCategory(+id);
    return { message: 'категория была успешно удалена' };
  }
}
