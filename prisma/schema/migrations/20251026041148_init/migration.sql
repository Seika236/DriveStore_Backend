/*
  Warnings:

  - Added the required column `link` to the `activaton_link` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "activaton_link" ADD COLUMN     "link" TEXT NOT NULL;
