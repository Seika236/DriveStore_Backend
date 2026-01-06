export class PostCommentsEntity {
  constructor(
    readonly id: number,
    readonly userId: number,
    readonly postId: number,
    readonly createdAt: Date,
    readonly comment: string,
    readonly parentId: number | null,
  ) {}
}
