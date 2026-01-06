export class UserPostLikesEntity {
  constructor(
    readonly userId: number,
    readonly postId: number,
  ) {}
}
