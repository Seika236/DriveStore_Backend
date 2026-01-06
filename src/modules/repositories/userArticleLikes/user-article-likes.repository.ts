import { SetArticleLikeDto } from './DTO/set-article-like.dto';
import { UserArticleLikesEntity } from '../../entities/user-article-likes.entity';

export interface UserArticleLikesRepository {
  checkLike(userId: number, articleId: number): Promise<boolean>;
  setLike(
    setArticleLikeDto: SetArticleLikeDto,
  ): Promise<UserArticleLikesEntity | void>;
  removeLike(userId: number, articleId: number): Promise<void>;
}
