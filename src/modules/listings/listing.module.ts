import { Module } from '@nestjs/common';
import { ListingsController } from './listings.controller';
import { ListingsService } from './listings.service';
import { PropertiesModule } from '../properties/properties.module';
import { FilesModule } from '../files/files.module';

@Module({
  controllers: [ListingsController],
  providers: [ListingsService],
  imports: [PropertiesModule, FilesModule],
  exports: [ListingsService],
})
export class ListingModule {}
