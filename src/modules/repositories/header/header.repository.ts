import { HeaderEntity } from '../../entities/header.entity';

export interface HeaderRepository {
  getHeaderByName(headerName: string): Promise<HeaderEntity | null>;
  getAllHeader(): Promise<HeaderEntity[]>;
  createHeader(headerName: string): Promise<HeaderEntity>;
}
