import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { LocalStrategy } from './local.strategy';
import { PassportModule } from '@nestjs/passport';
import { ActivationLinkService } from './activation-link.service';
import { RolesModule } from '../roles/roles.module';
import { AuthSerializer } from './serialization.provider';
import { EmailModule } from '../email/email.module';
import { RolesGuard } from './guards/role.guard';
import { ProfileModule } from '../profile/profile.module';
import { AddressModule } from '../address/address.module';

@Module({
  imports: [
    UsersModule,
    PassportModule.register({
      session: true,
    }),
    EmailModule,
    RolesModule,
    ProfileModule,
    AddressModule,
  ],
  controllers: [AuthController],
  providers: [
    RolesGuard,
    AuthService,
    LocalStrategy,
    ActivationLinkService,
    AuthSerializer,
  ],
})
export class AuthModule {}
