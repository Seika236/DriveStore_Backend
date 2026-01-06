import { FavoritesEntity } from '../../entities/favorites.entity';
import { CreateFavoriteDto } from './DTO/create-favorite.dto';

export interface FavoriteRepository {
  getAllFavoritesByUserId(id: number): Promise<FavoritesEntity[]>;
  createFavorite(
    createFavoriteDto: CreateFavoriteDto,
  ): Promise<FavoritesEntity>;
  removeAllFavoritesByUserId(id: number): Promise<void>;
  removeFavoriteByListingId(listingId: number, userId: number): Promise<void>;
}
