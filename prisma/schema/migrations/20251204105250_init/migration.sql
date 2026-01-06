-- DropForeignKey
ALTER TABLE "public"."articles_images" DROP CONSTRAINT "articles_images_article_id_fkey";

-- AddForeignKey
ALTER TABLE "articles_images" ADD CONSTRAINT "articles_images_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
