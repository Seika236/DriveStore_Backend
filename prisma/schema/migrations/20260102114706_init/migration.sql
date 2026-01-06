/*
  Warnings:

  - The primary key for the `announcements` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[user_id,listing_id]` on the table `announcements` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "announcements" DROP CONSTRAINT "announcements_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "announcements_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE UNIQUE INDEX "announcements_user_id_listing_id_key" ON "announcements"("user_id", "listing_id");
