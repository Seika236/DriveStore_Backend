-- CreateTable
CREATE TABLE "articles_images" (
    "id" SERIAL NOT NULL,
    "article_id" INTEGER NOT NULL,
    "image_name" TEXT NOT NULL,

    CONSTRAINT "articles_images_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "posts_images" (
    "id" SERIAL NOT NULL,
    "posts_id" INTEGER NOT NULL,
    "image_name" TEXT NOT NULL,

    CONSTRAINT "posts_images_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "articles_images" ADD CONSTRAINT "articles_images_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "Articles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "posts_images" ADD CONSTRAINT "posts_images_posts_id_fkey" FOREIGN KEY ("posts_id") REFERENCES "Posts"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
