-- DropIndex
DROP INDEX "public"."Questions_name_key";

-- CreateTable
CREATE TABLE "user_questions" (
    "question_survey_id" INTEGER NOT NULL,
    "question_name" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "user_questions_pkey" PRIMARY KEY ("question_survey_id","user_id","question_name")
);

-- AddForeignKey
ALTER TABLE "user_questions" ADD CONSTRAINT "user_questions_question_survey_id_question_name_fkey" FOREIGN KEY ("question_survey_id", "question_name") REFERENCES "Questions"("surveyId", "name") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_questions" ADD CONSTRAINT "user_questions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
