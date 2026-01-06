/*
  Warnings:

  - You are about to drop the `cart_listings` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[listing_id]` on the table `cart` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `listing_id` to the `cart` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."cart_listings" DROP CONSTRAINT "cart_listings_cart_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."cart_listings" DROP CONSTRAINT "cart_listings_listing_id_fkey";

-- AlterTable
ALTER TABLE "cart" ADD COLUMN     "listing_id" INTEGER NOT NULL;

-- DropTable
DROP TABLE "public"."cart_listings";

-- CreateIndex
CREATE UNIQUE INDEX "cart_listing_id_key" ON "cart"("listing_id");

-- AddForeignKey
ALTER TABLE "cart" ADD CONSTRAINT "cart_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
