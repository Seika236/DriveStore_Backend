/*
  Warnings:

  - The primary key for the `activaton_link` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `[id]` on the `activaton_link` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "activaton_link" DROP CONSTRAINT "activaton_link_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "activaton_link_pkey" PRIMARY KEY ("userId");
