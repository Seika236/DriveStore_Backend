import { CreateArticleCommentsDto } from './DTO/create-article-comments.dto';
import { ArticleCommentsEntity } from '../../entities/article-comments.entity';

export interface ArticleCommentsRepository {
  createComment(
    createArticleMessageDto: CreateArticleCommentsDto,
  ): Promise<ArticleCommentsEntity>;
  getAllCommentsByArticleId(
    articleId: number,
  ): Promise<ArticleCommentsEntity[]>;
  deleteComment(commentId: number): Promise<void>;
}
