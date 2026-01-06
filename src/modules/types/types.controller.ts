import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { TypesService } from './types.service';
import { CreateTypeDto } from '../repositories/type/DTO/create-type.dto';
import { UpdateTypeDto } from '../repositories/type/DTO/update-type.dto';

@Controller('types')
export class TypesController {
  constructor(private readonly typesService: TypesService) {}

  @Post()
  async createType(@Body() createTypeDto: CreateTypeDto) {
    return await this.typesService.createType(createTypeDto);
  }

  @Get()
  async getAllTypes() {
    return await this.typesService.getAllTypes();
  }

  @Get(':id')
  async getTypeById(@Param('id') id: string) {
    return this.typesService.getTypeById(+id);
  }

  @Patch()
  async updateType(@Body() updateTypeDto: UpdateTypeDto) {
    return this.typesService.updateType(updateTypeDto);
  }

  @Delete('/:id')
  async deleteType(@Param('id') id: string) {
    await this.typesService.deleteType(+id);
    return { message: 'тип была успешно удалена' };
  }
}
