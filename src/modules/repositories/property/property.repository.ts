import { PropertyEntity } from '../../entities/propery.entity';
import { CreatePropertyDto } from './DTO/create-property.dto';

export interface PropertyRepository {
  getPropertiesByListingId(listingId: number): Promise<PropertyEntity[]>;
  createProperty(createPropertyDto: CreatePropertyDto): Promise<PropertyEntity>;
}
