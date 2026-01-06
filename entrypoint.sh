#!/bin/sh

npx prisma migrate deploy --schema=./prisma/schema
npx prisma generate --schema=./prisma/schema

npx prisma migrate dev --name init --schema=./prisma/schema

exec "$@"