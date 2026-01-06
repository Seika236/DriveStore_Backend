-- CreateTable
CREATE TABLE "user_listing_views" (
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,

    CONSTRAINT "user_listing_views_pkey" PRIMARY KEY ("user_id","article_id")
);

-- AddForeignKey
ALTER TABLE "user_listing_views" ADD CONSTRAINT "user_listing_views_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_listing_views" ADD CONSTRAINT "user_listing_views_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "listings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
