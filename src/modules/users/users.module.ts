import { Module } from '@nestjs/common';
import UsersController from './users.controller';
import { UsersService } from './users.service';
import { RolesModule } from '../roles/roles.module';
import { AddressModule } from '../address/address.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
  imports: [RolesModule, AddressModule],
})
export class UsersModule {}
