/*
  Warnings:

  - Added the required column `city` to the `listings` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telephone` to the `listings` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "listings" ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "telephone" TEXT NOT NULL;
