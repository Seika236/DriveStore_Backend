import { RolesVariants } from '../repositories/role/role.constants';

export class RoleEntity {
  constructor(
    readonly id: number,
    readonly name: RolesVariants,
  ) {}
}
