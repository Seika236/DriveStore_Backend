export class ActivationLinkEntity {
  constructor(
    readonly userId: number,
    readonly link: string,
  ) {}
}
