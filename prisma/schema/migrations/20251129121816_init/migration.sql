/*
  Warnings:

  - The primary key for the `user_articles` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `[id]` on the `user_articles` table. All the data in the column will be lost.
  - The primary key for the `user_posts` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `[id]` on the `user_posts` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "user_articles" DROP CONSTRAINT "user_articles_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "user_articles_pkey" PRIMARY KEY ("user_id", "article_id");

-- AlterTable
ALTER TABLE "user_posts" DROP CONSTRAINT "user_posts_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "user_posts_pkey" PRIMARY KEY ("user_id", "article_id");
