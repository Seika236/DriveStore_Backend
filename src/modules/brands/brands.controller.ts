import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { BrandsService } from './brands.service';
import { CreateBrandDto } from '../repositories/brand/DTO/create-brand.dto';
import { UpdateBrandDto } from '../repositories/brand/DTO/update-brand.dto';

@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  @Post()
  async createBrand(@Body() createBrandDto: CreateBrandDto) {
    return await this.brandsService.createBrand(createBrandDto);
  }

  @Get()
  async getAllBrands() {
    return await this.brandsService.getAllBrands();
  }

  @Get('/:id')
  getBrandById(@Param('id') id: string) {
    return this.brandsService.getBrandById(+id);
  }

  @Patch()
  update(@Body() updateBrandDto: UpdateBrandDto) {
    return this.brandsService.updateBrand(updateBrandDto);
  }

  @Delete('/:id')
  remove(@Param('id') id: string) {
    return this.brandsService.deleteBrand(+id);
  }
}
