import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { FileRepository } from '../repositories/files/file.repository';
import path from 'node:path';
import * as fs from 'node:fs/promises';
import uuid from 'uuid';
import 'multer';

const staticPath = path.resolve(__dirname, '..', 'static');

@Injectable()
export class FilesService implements FileRepository {
  async writeImagesFile(file: Express.Multer.File): Promise<string> {
    const isHasUploadDirectory = await fs
      .access(staticPath)
      .then(() => true)
      .catch(() => false);

    if (!isHasUploadDirectory) {
      try {
        await fs.mkdir(staticPath);
      } catch (e) {
        throw new HttpException(
          'ошибка при загрузке изображений',
          HttpStatus.FORBIDDEN,
        );
      }
    }
    const imageName = `${uuid.v4()}.${file.originalname.split('.').at(-1)}`;
    try {
      await fs.writeFile(path.join(staticPath, imageName), file.buffer);
    } catch (error) {
      throw new HttpException(
        'произошла ошибка при записи изображения',
        HttpStatus.FORBIDDEN,
      );
    }

    return imageName;
  }
}
