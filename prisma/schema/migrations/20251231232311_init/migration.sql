-- DropForeignKey
ALTER TABLE "public"."messages" DROP CONSTRAINT "messages_buyer_id_fkey";

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_buyer_id_fkey" FOREIGN KEY ("buyer_id") REFERENCES "rooms"("id") ON DELETE CASCADE ON UPDATE CASCADE;
