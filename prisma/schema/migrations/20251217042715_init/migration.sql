/*
  Warnings:

  - You are about to drop the `listing_pictures` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."listing_pictures" DROP CONSTRAINT "listing_pictures_listing_id_fkey";

-- AlterTable
ALTER TABLE "listings" ALTER COLUMN "views" SET DEFAULT 0;

-- DropTable
DROP TABLE "public"."listing_pictures";

-- CreateTable
CREATE TABLE "listing_images" (
    "id" SERIAL NOT NULL,
    "listing_id" INTEGER NOT NULL,
    "imageName" TEXT NOT NULL,

    CONSTRAINT "listing_images_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "listing_images" ADD CONSTRAINT "listing_images_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
