/*
  Warnings:

  - You are about to drop the column `nikname` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "nikname",
ADD COLUMN     "nickname" TEXT NOT NULL DEFAULT 'User';
