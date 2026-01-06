/*
  Warnings:

  - You are about to drop the `_BrandToCategories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `brand_type` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `level` to the `rating` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."_BrandToCategories" DROP CONSTRAINT "_BrandToCategories_A_fkey";

-- DropForeignKey
ALTER TABLE "public"."_BrandToCategories" DROP CONSTRAINT "_BrandToCategories_B_fkey";

-- DropForeignKey
ALTER TABLE "public"."brand_type" DROP CONSTRAINT "brand_type_brand_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."brand_type" DROP CONSTRAINT "brand_type_type_id_fkey";

-- AlterTable
ALTER TABLE "rating" ADD COLUMN     "level" INTEGER NOT NULL;

-- DropTable
DROP TABLE "public"."_BrandToCategories";

-- DropTable
DROP TABLE "public"."brand_type";

-- CreateTable
CREATE TABLE "_BrandsToTypes" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_BrandsToTypes_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_BrandsToCategories" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_BrandsToCategories_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_BrandsToTypes_B_index" ON "_BrandsToTypes"("B");

-- CreateIndex
CREATE INDEX "_BrandsToCategories_B_index" ON "_BrandsToCategories"("B");

-- AddForeignKey
ALTER TABLE "_BrandsToTypes" ADD CONSTRAINT "_BrandsToTypes_A_fkey" FOREIGN KEY ("A") REFERENCES "brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BrandsToTypes" ADD CONSTRAINT "_BrandsToTypes_B_fkey" FOREIGN KEY ("B") REFERENCES "types"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BrandsToCategories" ADD CONSTRAINT "_BrandsToCategories_A_fkey" FOREIGN KEY ("A") REFERENCES "brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BrandsToCategories" ADD CONSTRAINT "_BrandsToCategories_B_fkey" FOREIGN KEY ("B") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;
