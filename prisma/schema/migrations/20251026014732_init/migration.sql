/*
  Warnings:

  - You are about to drop the `token` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."token" DROP CONSTRAINT "token_user_id_fkey";

-- DropTable
DROP TABLE "public"."token";

-- CreateTable
CREATE TABLE "jwt" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "token" TEXT NOT NULL,

    CONSTRAINT "jwt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "jwt_user_id_key" ON "jwt"("user_id");

-- AddForeignKey
ALTER TABLE "jwt" ADD CONSTRAINT "jwt_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
