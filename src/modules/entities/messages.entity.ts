export class MessagesEntity {
  constructor(
    readonly id: number,
    readonly roomId: number,
    readonly createdAt: Date,
    readonly authorId: number,
    readonly isViewed: boolean,
  ) {}
}
