export class ArticleCommentsEntity {
  constructor(
    readonly id: number,
    readonly userId: number,
    readonly articleId: number,
    readonly createdAt: Date,
    readonly comment: string,
    readonly parentId: number | null,
  ) {}
}
