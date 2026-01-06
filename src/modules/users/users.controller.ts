import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from '../repositories/user/DTO/create-user.dto';
import { IsAuthenticatedGuard } from '../auth/guards/isAuthenticated.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { Roles } from '../auth/role.decorator';
import { ChangeRoleDto } from '../repositories/user/DTO/change-role.dto';
import { RolesVariants } from '../repositories/role/role.constants';
import { ChangeUserDto } from '../repositories/user/DTO/change-user.dto';

@Controller('users')
class UsersController {
  constructor(private userService: UsersService) {}

  @UseGuards(IsAuthenticatedGuard)
  @Roles('ADMIN')
  @UseGuards(RolesGuard)
  @Get('/:id')
  async getUserById(@Param('id') id: string) {
    return await this.userService.getUserById(+id);
  }

  @Patch()
  changeUser(@Body() body: ChangeUserDto) {
    return this.userService.changeUser(body);
  }

  @UseGuards(IsAuthenticatedGuard)
  @Post()
  async createUser(@Body() createUserDto: CreateUserDto) {
    return await this.userService.createUser(createUserDto);
  }

  @UseGuards(IsAuthenticatedGuard)
  @Roles('ADMIN')
  @UseGuards(RolesGuard)
  @Delete('/:id')
  async deleteUser(@Param('id') id: string) {
    await this.userService.deleteUser(+id);
    return { message: 'user был успешно удалён' };
  }

  @UseGuards(IsAuthenticatedGuard)
  @Roles('ADMIN')
  @UseGuards(RolesGuard)
  @Post('/change/add/role')
  async addUserRole(@Body() changeRoleDto: ChangeRoleDto) {
    return await this.userService.addRole(changeRoleDto);
  }

  @UseGuards(IsAuthenticatedGuard)
  @Roles('ADMIN')
  @UseGuards(RolesGuard)
  @Delete('/change/remove/role/:role/id/:id')
  async removeUserRole(
    @Param('id') id: string,
    @Param('role') role: RolesVariants,
  ) {
    return await this.userService.removeRole({ id, role });
  }
}

export default UsersController;
