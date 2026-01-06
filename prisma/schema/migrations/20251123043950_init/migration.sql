/*
  Warnings:

  - The primary key for the `Questions` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[surveyId,name]` on the table `Questions` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Questions" DROP CONSTRAINT "Questions_pkey",
ADD CONSTRAINT "Questions_pkey" PRIMARY KEY ("surveyId");

-- CreateIndex
CREATE UNIQUE INDEX "Questions_surveyId_name_key" ON "Questions"("surveyId", "name");
