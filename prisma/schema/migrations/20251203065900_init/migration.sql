/*
  Warnings:

  - You are about to drop the column `total` on the `Questions` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Questions" DROP COLUMN "total";

-- AlterTable
ALTER TABLE "Survey" ADD COLUMN     "total" INTEGER NOT NULL DEFAULT 0;
