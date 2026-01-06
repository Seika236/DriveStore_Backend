import { TransportEntity } from '../../entities/transport.entity';

export interface TransportRepository {
  getTransportByName(transportName: string): Promise<TransportEntity | null>;
  getAllTransports(): Promise<TransportEntity[]>;
  createTransport(transportName: string): Promise<TransportEntity>;
}
