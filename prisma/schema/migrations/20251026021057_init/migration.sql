/*
  Warnings:

  - You are about to drop the column `post_id` on the `address` table. All the data in the column will be lost.
  - You are about to drop the `post_code` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `Longitude` to the `address` table without a default value. This is not possible if the table is not empty.
  - Added the required column `latitude` to the `address` table without a default value. This is not possible if the table is not empty.
  - Added the required column `street` to the `address` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."address" DROP CONSTRAINT "address_post_id_fkey";

-- DropIndex
DROP INDEX "public"."address_post_id_key";

-- AlterTable
ALTER TABLE "address" DROP COLUMN "post_id",
ADD COLUMN     "Longitude" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "latitude" DECIMAL(65,30) NOT NULL,
ADD COLUMN     "street" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."post_code";
