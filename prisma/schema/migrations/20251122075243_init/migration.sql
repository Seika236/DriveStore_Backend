-- DropForeignKey
ALTER TABLE "public"."Posts" DROP CONSTRAINT "Posts_survey_id_fkey";

-- AlterTable
ALTER TABLE "Posts" ALTER COLUMN "survey_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Posts" ADD CONSTRAINT "Posts_survey_id_fkey" FOREIGN KEY ("survey_id") REFERENCES "Survey"("id") ON DELETE SET NULL ON UPDATE CASCADE;
