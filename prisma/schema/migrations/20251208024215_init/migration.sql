/*
  Warnings:

  - You are about to drop the column `article_id` on the `post_comments` table. All the data in the column will be lost.
  - Added the required column `post_id` to the `post_comments` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."post_comments" DROP CONSTRAINT "post_comments_article_id_fkey";

-- AlterTable
ALTER TABLE "post_comments" DROP COLUMN "article_id",
ADD COLUMN     "post_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "post_comments" ADD CONSTRAINT "post_comments_post_id_fkey" FOREIGN KEY ("post_id") REFERENCES "Posts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
