import { ListingEntity } from '../../entities/listing.entity';
import { CreateListingDto } from './DTO/create-listing.dto';
import { UpdateListingDto } from './DTO/update-listing.dto';

export interface ListingRepository {
  getListingById(id: number): Promise<ListingEntity>;
  getAllListings(): Promise<ListingEntity[]>;
  createListing(
    createListingDto: CreateListingDto,
    // images: Array<Express.Multer.File>,
  ): Promise<ListingEntity>;
  updateListing(updateListingDto: UpdateListingDto): Promise<ListingEntity>;
  deleteListing(id: number): Promise<void>;
}
