/*
  Warnings:

  - The primary key for the `cart_listings` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `[id]` on the `cart_listings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "cart_listings" DROP CONSTRAINT "cart_listings_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "cart_listings_pkey" PRIMARY KEY ("listing_id", "cart_id");
