-- DropForeignKey
ALTER TABLE "public"."listing_images" DROP CONSTRAINT "listing_images_listing_id_fkey";

-- AddForeignKey
ALTER TABLE "listing_images" ADD CONSTRAINT "listing_images_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE CASCADE ON UPDATE CASCADE;
