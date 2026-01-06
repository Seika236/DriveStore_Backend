-- DropForeignKey
ALTER TABLE "public"."activaton_link" DROP CONSTRAINT "activaton_link_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."jwt" DROP CONSTRAINT "jwt_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."settings" DROP CONSTRAINT "settings_userId_fkey";

-- AddForeignKey
ALTER TABLE "activaton_link" ADD CONSTRAINT "activaton_link_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "settings" ADD CONSTRAINT "settings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "jwt" ADD CONSTRAINT "jwt_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
