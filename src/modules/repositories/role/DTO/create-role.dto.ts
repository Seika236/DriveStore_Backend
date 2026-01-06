import { RolesVariants } from '../role.constants';
import { IsString } from 'class-validator';

export class CreateRoleDto {
  @IsString({ message: 'Имя роли должно быть строкой' })
  name: RolesVariants;
}
