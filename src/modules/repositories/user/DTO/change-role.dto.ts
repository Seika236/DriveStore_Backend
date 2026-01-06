import { RolesVariants } from '../../role/role.constants';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class ChangeRoleDto {
  @IsString({ message: 'ID должен быть строкой' })
  @IsNotEmpty({ message: 'ID не может быть пустым' })
  readonly id: string;

  @IsEnum(RolesVariants, {
    message: `Роль должна быть одним из значений: ${Object.values(RolesVariants).join(', ')}`,
  })
  @IsNotEmpty({ message: 'Роль обязательна для заполнения' })
  readonly role: RolesVariants;
}
