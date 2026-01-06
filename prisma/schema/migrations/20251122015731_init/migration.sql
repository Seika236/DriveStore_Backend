/*
  Warnings:

  - You are about to drop the column `profile_img` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "profile_img" TEXT NOT NULL DEFAULT 'noname-avatar.jpg';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "profile_img",
ADD COLUMN     "telephone" TEXT;
