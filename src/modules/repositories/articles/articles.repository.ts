import { CreateArticleDto } from './DTO/create-article.dto';
import { ArticlesEntity } from '../../entities/articles.entity';

export interface ArticlesRepository {
  getAllArticlesByProfileId(
    profileId: number,
    page: number,
    limit: number,
  ): Promise<ArticlesEntity[]>;
  getAllArticles(page: number, limit: number): Promise<ArticlesEntity[]>;
  getArticlesById(id: number): Promise<ArticlesEntity | null>;
  createArticle(
    createArticleDto: CreateArticleDto,
    images: Array<Express.Multer.File> | undefined,
  ): Promise<ArticlesEntity>;
  deleteArticle(id: number): Promise<void>;
}
