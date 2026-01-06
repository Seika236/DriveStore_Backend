import { CreatePostCommentsDto } from '../articleMessages/DTO/create-post-comments.dto';
import { PostCommentsEntity } from '../../entities/post-comments.entity';

export interface PostCommentsRepository {
  createComment(
    createPostCommentDto: CreatePostCommentsDto,
  ): Promise<PostCommentsEntity>;
  getAllCommentsByPostId(postId: number): Promise<PostCommentsEntity[]>;
  deleteComment(commentId: number): Promise<void>;
}
