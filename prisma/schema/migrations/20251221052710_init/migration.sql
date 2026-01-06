-- DropForeignKey
ALTER TABLE "public"."properties" DROP CONSTRAINT "properties_listing_id_fkey";

-- AddForeignKey
ALTER TABLE "properties" ADD CONSTRAINT "properties_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE CASCADE ON UPDATE CASCADE;
