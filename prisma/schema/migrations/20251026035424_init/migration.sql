/*
  Warnings:

  - The primary key for the `announcements` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `listingId` on the `announcements` table. All the data in the column will be lost.
  - Added the required column `listing_id` to the `announcements` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."announcements" DROP CONSTRAINT "announcements_listingId_fkey";

-- AlterTable
ALTER TABLE "announcements" DROP CONSTRAINT "announcements_pkey",
DROP COLUMN "listingId",
ADD COLUMN     "listing_id" INTEGER NOT NULL,
ADD CONSTRAINT "announcements_pkey" PRIMARY KEY ("user_id", "listing_id");

-- AddForeignKey
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
