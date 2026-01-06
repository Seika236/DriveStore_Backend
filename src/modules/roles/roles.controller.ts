import { Body, Controller, Get, Param, Post, Query, Session } from '@nestjs/common';
import { RolesVariants } from '../repositories/role/role.constants';
import { RolesService } from './roles.service';
import { Session as ExpressSession } from 'express-session';
import { CreateRoleDto } from '../repositories/role/DTO/create-role.dto';

@Controller('roles')
export class RolesController {
  constructor(private roleService: RolesService) {}

  @Post()
  async createRole(@Body() body: CreateRoleDto) {
    return await this.roleService.createRole(body.name);
  }

  @Get('/:id')
  async getRoleById(
    @Session() session: ExpressSession,
    @Param('id') id: string,
  ) {
    return await this.roleService.getRoleById(+id);
  }

  @Get()
  async getAllRoles() {
    return await this.roleService.getAllRoles();
  }

  @Get()
  async getRoleByName(@Query('name') name: RolesVariants) {
    return await this.roleService.getRoleByName(name);
  }
}
