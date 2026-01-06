-- CreateTable
CREATE TABLE "user_articles" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,
    "like" BOOLEAN NOT NULL,
    "view" BOOLEAN NOT NULL,

    CONSTRAINT "user_articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_posts" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,
    "like" BOOLEAN NOT NULL,
    "view" BOOLEAN NOT NULL,

    CONSTRAINT "user_posts_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_articles_user_id_key" ON "user_articles"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_articles_article_id_key" ON "user_articles"("article_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_posts_user_id_key" ON "user_posts"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_posts_article_id_key" ON "user_posts"("article_id");

-- AddForeignKey
ALTER TABLE "user_articles" ADD CONSTRAINT "user_articles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_articles" ADD CONSTRAINT "user_articles_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Articles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_posts" ADD CONSTRAINT "user_posts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_posts" ADD CONSTRAINT "user_posts_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Posts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
