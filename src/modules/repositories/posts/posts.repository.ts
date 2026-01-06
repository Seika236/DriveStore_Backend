import { CreatePostDto } from './DTO/create-post.dto';
import { PostEntity } from '../../entities/post.entity';

export interface PostsRepository {
  getAllPostsByProfileId(
    profileId: number,
    limit: number,
    cursor: number,
  ): Promise<PostEntity[]>;
  getAllPosts(limit: number, cursor: number): Promise<PostEntity[]>;
  getPostById(id: number): Promise<PostEntity | null>;
  createPost(
    createPostDto: CreatePostDto,
    images: Array<Express.Multer.File> | undefined,
  ): Promise<PostEntity>;
  deletePost(id: number): Promise<void>;
}
