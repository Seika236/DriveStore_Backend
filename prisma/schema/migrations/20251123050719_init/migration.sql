/*
  Warnings:

  - The primary key for the `Questions` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropIndex
DROP INDEX "public"."Questions_surveyId_name_key";

-- AlterTable
ALTER TABLE "Questions" DROP CONSTRAINT "Questions_pkey",
ADD CONSTRAINT "Questions_pkey" PRIMARY KEY ("surveyId", "name");
