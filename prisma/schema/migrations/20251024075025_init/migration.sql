/*
  Warnings:

  - Made the column `nikname` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "User" ADD COLUMN     "age" INTEGER,
ALTER COLUMN "nikname" SET NOT NULL,
ALTER COLUMN "profile_img" SET DEFAULT 'noname-avatar.jpg';
