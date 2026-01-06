/*
  Warnings:

  - A unique constraint covering the columns `[surveyId,name]` on the table `Questions` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Questions_surveyId_name_key" ON "Questions"("surveyId", "name");
