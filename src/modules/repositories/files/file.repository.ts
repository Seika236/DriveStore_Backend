export interface FileRepository {
  writeImagesFile(file: any): Promise<string>;
}
