-- DropForeignKey
ALTER TABLE "public"."user_listing_views" DROP CONSTRAINT "user_listing_views_article_id_fkey";

-- AddForeignKey
ALTER TABLE "user_listing_views" ADD CONSTRAINT "user_listing_views_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "listings"("id") ON DELETE CASCADE ON UPDATE CASCADE;
