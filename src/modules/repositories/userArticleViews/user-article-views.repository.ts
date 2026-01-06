import { SetArticleViewDto } from './DTO/set-article-view.dto';
import { UserArticleViewsEntity } from '../../entities/user-article-views.entity';

export interface UserArticleViewsRepository {
  setView(
    setArticleViewDto: SetArticleViewDto,
  ): Promise<UserArticleViewsEntity | void>;
  checkView(userId: number, articleId: number): Promise<boolean>;
}
