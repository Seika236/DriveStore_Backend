-- AlterTable
ALTER TABLE "Articles" ADD COLUMN     "type" TEXT NOT NULL DEFAULT 'article';

-- AlterTable
ALTER TABLE "Posts" ADD COLUMN     "type" TEXT NOT NULL DEFAULT 'post';
