import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Request,
  Response,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthorizationDto } from '../repositories/auth/DTO/authorization.dto';
import type { Request as ExpressRequest, Response as ExpressResponse } from 'express';
import { LocalAuthGuard } from './guards/aunheficate.guard';
import { UserEntity } from '../entities/user.entity';
import { IsAuthenticatedGuard } from './guards/isAuthenticated.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('authorization')
  async Authorization(@Body() body: AuthorizationDto) {
    await this.authService.Authorization(body);
    return { message: 'регистрация прошла успешно' };
  }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  Login(@Request() req: ExpressRequest) {
    if (!(req.user as Omit<UserEntity, 'password'>)?.isActive) {
      throw new HttpException(
        'пользователь не подтвердил почту',
        HttpStatus.UNAUTHORIZED,
      );
    }
    return req.user;
  }

  @Get('check')
  @UseGuards(IsAuthenticatedGuard)
  CheckAuth(@Request() req: ExpressRequest) {
    return req.user;
  }

  @Post('logout')
  async Logout(
    @Request() req: ExpressRequest,
    @Response() res: ExpressResponse,
  ) {
    return req.logout(() => {
      res.redirect('/login');
    });
  }

  @Get('activate/:link')
  async ActivateEmail(@Param('link') link: string) {
    return this.authService.ActivateEmail(link);
  }

  @Get('resend/:email')
  async ResendEmail(@Param('email') email: string) {
    await this.authService.ResendEmail(email);
    return {
      message: `повторное сообщение было успешно отправлено на почту ${email}`,
    };
  }
}
