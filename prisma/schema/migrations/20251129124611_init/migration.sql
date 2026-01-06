/*
  Warnings:

  - You are about to drop the `user_articles` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_posts` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."user_articles" DROP CONSTRAINT "user_articles_article_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."user_articles" DROP CONSTRAINT "user_articles_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."user_posts" DROP CONSTRAINT "user_posts_article_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."user_posts" DROP CONSTRAINT "user_posts_user_id_fkey";

-- DropTable
DROP TABLE "public"."user_articles";

-- DropTable
DROP TABLE "public"."user_posts";

-- CreateTable
CREATE TABLE "user_article_likes" (
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,

    CONSTRAINT "user_article_likes_pkey" PRIMARY KEY ("user_id","article_id")
);

-- CreateTable
CREATE TABLE "user_article_views" (
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,

    CONSTRAINT "user_article_views_pkey" PRIMARY KEY ("user_id","article_id")
);

-- CreateTable
CREATE TABLE "user_post_likes" (
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,

    CONSTRAINT "user_post_likes_pkey" PRIMARY KEY ("user_id","article_id")
);

-- CreateTable
CREATE TABLE "user_post_views" (
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,

    CONSTRAINT "user_post_views_pkey" PRIMARY KEY ("user_id","article_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_article_likes_user_id_key" ON "user_article_likes"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_article_likes_article_id_key" ON "user_article_likes"("article_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_article_views_user_id_key" ON "user_article_views"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_article_views_article_id_key" ON "user_article_views"("article_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_post_likes_user_id_key" ON "user_post_likes"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_post_likes_article_id_key" ON "user_post_likes"("article_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_post_views_user_id_key" ON "user_post_views"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_post_views_article_id_key" ON "user_post_views"("article_id");

-- AddForeignKey
ALTER TABLE "user_article_likes" ADD CONSTRAINT "user_article_likes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_article_likes" ADD CONSTRAINT "user_article_likes_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Articles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_article_views" ADD CONSTRAINT "user_article_views_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_article_views" ADD CONSTRAINT "user_article_views_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Articles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_post_likes" ADD CONSTRAINT "user_post_likes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_post_likes" ADD CONSTRAINT "user_post_likes_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Posts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_post_views" ADD CONSTRAINT "user_post_views_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_post_views" ADD CONSTRAINT "user_post_views_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Posts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
