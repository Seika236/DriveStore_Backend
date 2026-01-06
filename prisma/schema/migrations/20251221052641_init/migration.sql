-- DropForeignKey
ALTER TABLE "public"."announcements" DROP CONSTRAINT "announcements_listing_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."announcements" DROP CONSTRAINT "announcements_user_id_fkey";

-- AddForeignKey
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_listing_id_fkey" FOREIGN KEY ("listing_id") REFERENCES "listings"("id") ON DELETE CASCADE ON UPDATE CASCADE;
