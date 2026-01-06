import { SetPostViewDto } from './DTO/set-post-view.dto';
import { UserPostViewsEntity } from '../../entities/user-post-views.entity';

export interface UserPostViewsRepository {
  setView(setPostViewDto: SetPostViewDto): Promise<UserPostViewsEntity | void>;
  checkView(userId: number, postId: number): Promise<boolean>;
}
