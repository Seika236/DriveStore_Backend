import { Global, Module } from '@nestjs/common';
import { FilesService } from './files.service';

@Global()
@Module({
  exports: [FilesService],
  providers: [FilesService],
})
export class FilesModule {}
