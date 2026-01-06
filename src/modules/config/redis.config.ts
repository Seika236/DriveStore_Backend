import { RedisStore } from 'connect-redis';
import { createClient } from 'redis';

export async function redisConfig() {
  const redisClient = createClient({
    socket: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
    },
  });

  await redisClient.connect();

  const redisStore = new RedisStore({ client: redisClient });
  return redisStore;
}
