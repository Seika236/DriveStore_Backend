-- AlterTable
ALTER TABLE "Articles" ADD COLUMN     "total_likes" INTEGER DEFAULT 0,
ADD COLUMN     "total_views" INTEGER DEFAULT 0;

-- AlterTable
ALTER TABLE "Posts" ADD COLUMN     "total_likes" INTEGER DEFAULT 0,
ADD COLUMN     "total_views" INTEGER DEFAULT 0;
