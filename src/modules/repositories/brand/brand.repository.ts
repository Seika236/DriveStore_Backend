import { CreateBrandDto } from './DTO/create-brand.dto';
import { BrandEntity } from '../../entities/brand.entity';
import { UpdateBrandDto } from './DTO/update-brand.dto';

export interface BrandRepository {
  getBrandById(id: number): Promise<BrandEntity>;
  getAllBrands(): Promise<BrandEntity[]>;
  createBrand(brand: CreateBrandDto): Promise<BrandEntity>;
  updateBrand(updateBrandDto: UpdateBrandDto): Promise<BrandEntity>;
  deleteBrand(id: number): Promise<void>;
}
