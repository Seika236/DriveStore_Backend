export class ListingEntity {
  constructor(
    readonly id: number,
    readonly categoryId: number,
    readonly typeId: number,
    readonly brandId: number,
    readonly views: number,
    readonly price: number,
    readonly city: string,
    readonly telephone: string,
    readonly createdAt: Date,
    readonly description: string | null,
  ) {}
}
