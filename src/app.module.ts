import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { ListingModule } from './modules/listings/listing.module';
import { OrdersModule } from './modules/orders/orders.module';
import { RolesController } from './modules/roles/roles.controller';
import { RolesModule } from './modules/roles/roles.module';
import { SettingsModule } from './modules/settings/settings.module';
import { AddressModule } from './modules/address/address.module';
import { OrderListingModule } from './modules/order-listing/order-listing.module';
import { PostCodeModule } from './modules/post-code/post-code.module';
import { UserRolesModule } from './modules/user-roles/user-roles.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './modules/prisma/prisma.module';
import { TypesModule } from './modules/types/types.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { EmailModule } from './modules/email/email.module';
import { BrandsModule } from './modules/brands/brands.module';
import { ProfileModule } from './modules/profile/profile.module';
import { ArticlesModule } from './modules/articles/articles.module';
import { TransportModule } from './modules/transport/transport.module';
import { HeaderModule } from './modules/header/header.module';
import { PostsModule } from './modules/posts/posts.module';
import { SurveyModule } from './modules/survey/survey.module';
import { QuestionModule } from './modules/question/question.module';
import { FilesModule } from './modules/files/files.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { UserPostLikesModule } from './modules/user-post-likes/user-post-likes.module';
import { UserPostViewsModule } from './modules/user-post-views/user-post-views.module';
import { UserArticleViewsModule } from './modules/user-article-views/user-article-views.module';
import { UserArticleLikesModule } from './modules/user-article-likes/user-article-likes.module';
import { UserQuestionsModule } from './modules/user-questions/user-questions.module';
import { ArticleCommentsModule } from './modules/article-messages/article-comments.module';
import { PostMessagesModule } from './modules/post-comments/post-comments.module';
import { AnnouncementsModule } from './modules/announcements/announcements.module';
import { Module } from '@nestjs/common';
import { UserListingViewsModule } from './modules/user-listing-views/user-listing-views.module';
import { FavoriteModule } from './modules/favorite/favorite.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { MessagesModule } from './modules/messages/messages.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.${process.env.NODE_ENV}.env`,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, 'modules', 'static'),
    }),
    UsersModule,
    AuthModule,
    BrandsModule,
    ListingModule,
    OrdersModule,
    RolesModule,
    SettingsModule,
    AddressModule,
    OrderListingModule,
    PostCodeModule,
    UserRolesModule,
    PrismaModule,
    TypesModule,
    CategoriesModule,
    PropertiesModule,
    EmailModule,
    ProfileModule,
    ArticlesModule,
    TransportModule,
    HeaderModule,
    PostsModule,
    SurveyModule,
    QuestionModule,
    FilesModule,
    UserPostLikesModule,
    UserPostViewsModule,
    UserArticleViewsModule,
    UserArticleLikesModule,
    UserQuestionsModule,
    ArticleCommentsModule,
    PostMessagesModule,
    AnnouncementsModule,
    UserListingViewsModule,
    FavoriteModule,
    RoomsModule,
    MessagesModule,
  ],
  controllers: [RolesController],
  providers: [],
})
export class AppModule {}
