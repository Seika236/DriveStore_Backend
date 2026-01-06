export class AnnouncementEntity {
  constructor(
    readonly id: number,
    readonly userId: number,
    readonly listingId: number,
    assignedAt: number,
  ) {}
}
