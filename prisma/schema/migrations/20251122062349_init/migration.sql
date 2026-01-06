/*
  Warnings:

  - You are about to drop the column `name` on the `Survey` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name]` on the table `Header` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `Transport` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `title` to the `Survey` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Survey" DROP COLUMN "name",
ADD COLUMN     "title" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Header_name_key" ON "Header"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Transport_name_key" ON "Transport"("name");
