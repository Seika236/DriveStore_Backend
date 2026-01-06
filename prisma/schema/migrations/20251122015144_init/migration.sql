/*
  Warnings:

  - The primary key for the `Questions` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `[id]` on the `Questions` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[survey_id]` on the table `Posts` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `survey_id` to the `Posts` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Questions" DROP CONSTRAINT "Questions_surveyId_fkey";

-- AlterTable
ALTER TABLE "Posts" ADD COLUMN     "survey_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Questions" DROP CONSTRAINT "Questions_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "Questions_pkey" PRIMARY KEY ("surveyId");

-- CreateIndex
CREATE UNIQUE INDEX "Posts_survey_id_key" ON "Posts"("survey_id");

-- AddForeignKey
ALTER TABLE "Posts" ADD CONSTRAINT "Posts_survey_id_fkey" FOREIGN KEY ("survey_id") REFERENCES "Survey"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Questions" ADD CONSTRAINT "Questions_surveyId_fkey" FOREIGN KEY ("surveyId") REFERENCES "Survey"("id") ON DELETE CASCADE ON UPDATE CASCADE;
