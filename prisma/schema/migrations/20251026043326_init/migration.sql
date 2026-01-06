/*
  Warnings:

  - You are about to drop the `brand_category` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."brand_category" DROP CONSTRAINT "brand_category_brand_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."brand_category" DROP CONSTRAINT "brand_category_category_id_fkey";

-- DropTable
DROP TABLE "public"."brand_category";

-- CreateTable
CREATE TABLE "_BrandToCategories" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_BrandToCategories_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_BrandToCategories_B_index" ON "_BrandToCategories"("B");

-- AddForeignKey
ALTER TABLE "_BrandToCategories" ADD CONSTRAINT "_BrandToCategories_A_fkey" FOREIGN KEY ("A") REFERENCES "brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BrandToCategories" ADD CONSTRAINT "_BrandToCategories_B_fkey" FOREIGN KEY ("B") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;
