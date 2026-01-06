import { CategoryEntity } from '../../entities/category.entity';
import { CreateCategoryDto } from './DTO/create-category.dto';
import { UpdateCategoryDto } from './DTO/update-category.dto';

export interface CategoryRepository {
  getCategoryById(id: number): Promise<CategoryEntity>;
  getAllCategory(): Promise<CategoryEntity[]>;
  createCategory(createCategoryDto: CreateCategoryDto): Promise<CategoryEntity>;
  updateCategory(updateCategoryDto: UpdateCategoryDto): Promise<CategoryEntity>;
  deleteCategory(id: number): Promise<void>;
}
