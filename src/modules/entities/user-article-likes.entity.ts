export class UserArticleLikesEntity {
  constructor(
    readonly userId: number,
    readonly articleId: number,
  ) {}
}
