/*
  Warnings:

  - Made the column `total_likes` on table `Articles` required. This step will fail if there are existing NULL values in that column.
  - Made the column `total_views` on table `Articles` required. This step will fail if there are existing NULL values in that column.
  - Made the column `total_likes` on table `Posts` required. This step will fail if there are existing NULL values in that column.
  - Made the column `total_views` on table `Posts` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Articles" ALTER COLUMN "total_likes" SET NOT NULL,
ALTER COLUMN "total_views" SET NOT NULL;

-- AlterTable
ALTER TABLE "Posts" ALTER COLUMN "total_likes" SET NOT NULL,
ALTER COLUMN "total_views" SET NOT NULL;
