/*
  Warnings:

  - You are about to drop the column `address_id` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `level` on the `rating` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `address` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `address` table without a default value. This is not possible if the table is not empty.
  - Added the required column `rating` to the `rating` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."User" DROP CONSTRAINT "User_address_id_fkey";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "address_id";

-- AlterTable
ALTER TABLE "address" ADD COLUMN     "userId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "rating" DROP COLUMN "level",
ADD COLUMN     "comment" TEXT,
ADD COLUMN     "rating" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "address_userId_key" ON "address"("userId");

-- AddForeignKey
ALTER TABLE "address" ADD CONSTRAINT "address_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
