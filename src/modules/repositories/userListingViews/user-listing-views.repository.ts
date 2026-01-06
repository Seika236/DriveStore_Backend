import { UserListingViewsEntity } from '../../entities/user-listing-views.entity';
import { SetListingViewDto } from './DTO/set-listing-view.dto';

export interface UserListingViewsRepository {
  setView(
    setListingViewDto: SetListingViewDto,
  ): Promise<UserListingViewsEntity | void>;
  checkView(userId: number, listingId: number): Promise<boolean>;
}
