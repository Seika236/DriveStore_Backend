export class TokenEntity {
  constructor(
    readonly id: number,
    readonly userId: number,
    readonly token: string,
  ) {}
}
