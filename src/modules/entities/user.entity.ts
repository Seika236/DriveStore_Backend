export class UserEntity {
  constructor(
    readonly id: number,
    readonly name: string,
    readonly email: string,
    readonly password: string,
    readonly createdAt: Date,
    readonly nickname: string,
    readonly isActive: boolean,
    readonly age: string | null,
    readonly about: string | null,
  ) {}
}
