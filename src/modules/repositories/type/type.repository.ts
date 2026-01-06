import { TypeEntity } from '../../entities/type.entity';
import { CreateTypeDto } from './DTO/create-type.dto';
import { UpdateTypeDto } from './DTO/update-type.dto';

export interface TypeRepository {
  getTypeById(id: number): Promise<TypeEntity>;
  getAllTypes(): Promise<TypeEntity[]>;
  createType(type: CreateTypeDto): Promise<TypeEntity>;
  deleteType(id: number): Promise<void>;
  updateType(updateTypeDto: UpdateTypeDto): Promise<TypeEntity>;
}
