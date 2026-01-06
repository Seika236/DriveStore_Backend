import { SetPostLikeDto } from './DTO/set-post-like.dto';
import { UserPostLikesEntity } from '../../entities/user-post-likes.entity';

export interface UserPostLikesRepository {
  checkLike(userId: number, postId: number): Promise<boolean>;
  setLike(setPostLikeDto: SetPostLikeDto): Promise<UserPostLikesEntity | void>;
  removeLike(userId: number, postId: number): Promise<void>;
}
