-- DropForeignKey
ALTER TABLE "public"."posts_images" DROP CONSTRAINT "posts_images_posts_id_fkey";

-- AddForeignKey
ALTER TABLE "posts_images" ADD CONSTRAINT "posts_images_posts_id_fkey" FOREIGN KEY ("posts_id") REFERENCES "Posts"("id") ON DELETE CASCADE ON UPDATE CASCADE;
