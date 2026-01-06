-- DropForeignKey
ALTER TABLE "public"."Articles" DROP CONSTRAINT "Articles_profileId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Posts" DROP CONSTRAINT "Posts_profileId_fkey";

-- AlterTable
ALTER TABLE "Articles" ALTER COLUMN "mileage" DROP NOT NULL,
ALTER COLUMN "spent" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Articles" ADD CONSTRAINT "Articles_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Posts" ADD CONSTRAINT "Posts_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
