import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as process from 'node:process';
import session from 'express-session';
import passport from 'passport';
import { redisConfig } from './modules/config/redis.config';
import { UserEntity } from './modules/entities/user.entity';
import { ValidationPipe } from '@nestjs/common';

declare module 'express-session' {
  interface SessionData {
    user: Omit<UserEntity, 'password'>;
  }
}

async function start() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  });

  const redisStore = await redisConfig();

  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  app.use(
    session({
      store: redisStore,
      secret: process.env.REDIS_SECRET || 'my-secret',
      resave: false,
      saveUninitialized: false,
      cookie: {
        sameSite: 'lax',
        httpOnly: true,
        maxAge: 60000 * 5 * 5 * 20,
      },
    }),
  );
  app.use(passport.initialize());
  app.use(passport.session());

  await app.listen(process.env.PORT ?? 3000, () => {
    console.log(`server start on ${process.env.PORT ?? 3000} port `);
  });
}
start();
