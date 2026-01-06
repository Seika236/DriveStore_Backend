import { RolesVariants } from './role.constants';
import { RoleEntity } from '../../entities/role.entity';

export interface RoleRepository {
  getRoleById(id: number): Promise<RoleEntity | null>;
  getRoleByName(name: RolesVariants): Promise<RoleEntity | null>;
  getAllRoles(): Promise<RoleEntity[]>;
  createRole(name: RolesVariants): Promise<RoleEntity>;
}
