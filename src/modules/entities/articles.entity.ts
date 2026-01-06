export class ArticlesEntity {
  constructor(
    readonly id: number,
    readonly profileId: number,
    readonly title: string,
    readonly description: string,
    readonly totalLikes: number,
    readonly totalViews: number,
    readonly transportId: number,
    readonly headerId: number,
    readonly isPublic: boolean,
    readonly mileage: number | null,
    readonly spent: number | null,
  ) {}
}
